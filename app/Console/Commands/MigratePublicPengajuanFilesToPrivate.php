<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use Illuminate\Filesystem\FilesystemAdapter;
use Illuminate\Support\Facades\Storage;

class MigratePublicPengajuanFilesToPrivate extends Command
{
    /**
     * The name and signature of the console command.
     *
     * @var string
     */
    protected $signature = 'pengajuan:migrate-public-files';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Move legacy submission files from public to private storage';

    /**
     * Execute the console command.
     */
    public function handle(): int
    {
        $publicDisk = Storage::disk('public');
        $privateDisk = Storage::disk('private');
        $paths = $publicDisk->allFiles('pengajuan');

        if ($paths === []) {
            $this->info('No public submission files need migration.');

            return self::SUCCESS;
        }

        $migratedCount = 0;

        foreach ($paths as $path) {
            $sourceChecksum = $this->checksum($publicDisk, $path);

            if ($sourceChecksum === null) {
                $this->error('A public submission file could not be read; migration stopped.');

                return self::FAILURE;
            }

            if ($privateDisk->exists($path)) {
                if ($this->checksum($privateDisk, $path) !== $sourceChecksum) {
                    $this->error('A private file conflicts with a public file; neither copy was removed.');

                    return self::FAILURE;
                }
            } else {
                $sourceStream = $publicDisk->readStream($path);

                if (! is_resource($sourceStream)) {
                    $this->error('A public submission file could not be opened; migration stopped.');

                    return self::FAILURE;
                }

                try {
                    $stored = $privateDisk->put($path, $sourceStream);
                } finally {
                    fclose($sourceStream);
                }

                if ($stored === false) {
                    $this->error('A private copy could not be written; the public original was retained.');

                    return self::FAILURE;
                }

                if ($this->checksum($privateDisk, $path) !== $sourceChecksum) {
                    if (! $privateDisk->delete($path)) {
                        $this->error('Private copy verification failed and its incomplete copy could not be removed.');
                    }

                    $this->error('Private copy verification failed; the public original was retained.');

                    return self::FAILURE;
                }
            }

            if (! $publicDisk->delete($path)) {
                $this->error('A verified private copy exists, but its public original could not be removed.');

                return self::FAILURE;
            }

            $migratedCount++;
        }

        $this->info("Migrated {$migratedCount} submission file(s) to private storage.");

        return self::SUCCESS;
    }

    private function checksum(FilesystemAdapter $disk, string $path): ?string
    {
        $stream = $disk->readStream($path);

        if (! is_resource($stream)) {
            return null;
        }

        try {
            $context = hash_init('sha256');

            if (hash_update_stream($context, $stream) === false) {
                return null;
            }

            return hash_final($context);
        } finally {
            fclose($stream);
        }
    }
}
