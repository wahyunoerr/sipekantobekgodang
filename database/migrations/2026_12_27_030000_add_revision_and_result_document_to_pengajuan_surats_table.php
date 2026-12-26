<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * @var array<int, string>
     */
    private const PREVIOUS_STATUSES = [
        'draft',
        'submitted',
        'processing',
        'approved',
        'rejected',
    ];

    /**
     * @var array<int, string>
     */
    private const UPDATED_STATUSES = [
        'draft',
        'submitted',
        'processing',
        'revision',
        'approved',
        'rejected',
    ];

    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('pengajuan_surats', function (Blueprint $table) {
            $table->string('hasil_surat_path')->nullable()->after('nomor_surat');
            $table->string('hasil_surat_nama')->nullable()->after('hasil_surat_path');
            $table->timestamp('hasil_surat_uploaded_at')->nullable()->after('hasil_surat_nama');
            $table->foreignId('hasil_surat_uploaded_by')
                ->nullable()
                ->after('hasil_surat_uploaded_at')
                ->constrained('users')
                ->nullOnDelete();
        });

        $driver = Schema::getConnection()->getDriverName();

        if (in_array($driver, ['mysql', 'mariadb'], true)) {
            DB::statement("ALTER TABLE pengajuan_surats MODIFY status ENUM('draft', 'submitted', 'processing', 'revision', 'approved', 'rejected') NOT NULL DEFAULT 'draft'");
        } else {
            // Run enum change after adding the FK so SQLite's table rebuild retains the CHECK constraint.
            Schema::table('pengajuan_surats', function (Blueprint $table) {
                $table->enum('status', self::UPDATED_STATUSES)->default('draft')->change();
            });
        }
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        if (DB::table('pengajuan_surats')->where('status', 'revision')->exists()) {
            throw new RuntimeException('Cannot roll back revision status while pengajuan_surats rows still have status revision.');
        }

        Schema::table('pengajuan_surats', function (Blueprint $table) {
            $table->dropConstrainedForeignId('hasil_surat_uploaded_by');
            $table->dropColumn([
                'hasil_surat_path',
                'hasil_surat_nama',
                'hasil_surat_uploaded_at',
            ]);
        });

        $driver = Schema::getConnection()->getDriverName();

        if (in_array($driver, ['mysql', 'mariadb'], true)) {
            DB::statement("ALTER TABLE pengajuan_surats MODIFY status ENUM('draft', 'submitted', 'processing', 'approved', 'rejected') NOT NULL DEFAULT 'draft'");
        } else {
            Schema::table('pengajuan_surats', function (Blueprint $table) {
                $table->enum('status', self::PREVIOUS_STATUSES)->default('draft')->change();
            });
        }
    }
};
