<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        $this->assertNoDuplicateValues('jenis_forms', ['name']);
        $this->assertNoDuplicateValues('persyaratans', ['name']);
        $this->assertNoDuplicateValues('persyaratan_has_jenis_surat', ['persyaratan_id', 'jenis_surat_id']);

        Schema::table('jenis_forms', function (Blueprint $table) {
            $table->unique('name');
        });

        Schema::table('persyaratans', function (Blueprint $table) {
            $table->unique('name');
        });

        Schema::table('persyaratan_has_jenis_surat', function (Blueprint $table) {
            $table->unique(['persyaratan_id', 'jenis_surat_id'], 'persyaratan_jenis_surat_unique');
        });

        Schema::table('jenis_surats', function (Blueprint $table) {
            $table->dropForeign(['form_id']);
            $table->foreign('form_id')
                ->references('id')
                ->on('jenis_forms')
                ->restrictOnDelete()
                ->cascadeOnUpdate();
        });

        $hasNonUniqueNomorSuratIndex = $this->hasNonUniqueIndex('pengajuan_surats', 'pengajuan_surats_nomor_surat_index');

        Schema::table('pengajuan_surats', function (Blueprint $table) use ($hasNonUniqueNomorSuratIndex) {
            if ($hasNonUniqueNomorSuratIndex) {
                $table->dropIndex('pengajuan_surats_nomor_surat_index');
            }

            $table->index(['status', 'created_at'], 'pengajuan_surats_status_created_at_index');
            $table->index(['user_id', 'jenis_surat_id', 'status'], 'pengajuan_surats_user_jenis_status_index');
        });

        Schema::table('notifications', function (Blueprint $table) {
            $table->index(['user_id', 'created_at'], 'notifications_user_id_created_at_index');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('notifications', function (Blueprint $table) {
            $table->dropIndex('notifications_user_id_created_at_index');
        });

        $hasNonUniqueNomorSuratIndex = $this->hasNonUniqueIndex('pengajuan_surats', 'pengajuan_surats_nomor_surat_index');

        Schema::table('pengajuan_surats', function (Blueprint $table) use ($hasNonUniqueNomorSuratIndex) {
            $table->dropIndex('pengajuan_surats_status_created_at_index');
            $table->dropIndex('pengajuan_surats_user_jenis_status_index');

            if (! $hasNonUniqueNomorSuratIndex) {
                $table->index('nomor_surat', 'pengajuan_surats_nomor_surat_index');
            }
        });

        Schema::table('jenis_surats', function (Blueprint $table) {
            $table->dropForeign(['form_id']);
            $table->foreign('form_id')
                ->references('id')
                ->on('jenis_forms')
                ->cascadeOnDelete()
                ->cascadeOnUpdate();
        });

        Schema::table('persyaratan_has_jenis_surat', function (Blueprint $table) {
            $table->dropUnique('persyaratan_jenis_surat_unique');
        });

        Schema::table('persyaratans', function (Blueprint $table) {
            $table->dropUnique(['name']);
        });

        Schema::table('jenis_forms', function (Blueprint $table) {
            $table->dropUnique(['name']);
        });
    }

    /**
     * @param  array<int, string>  $columns
     */
    private function assertNoDuplicateValues(string $table, array $columns): void
    {
        $hasDuplicates = DB::table($table)
            ->select($columns)
            ->groupBy($columns)
            ->havingRaw('COUNT(*) > 1')
            ->exists();

        if ($hasDuplicates) {
            $columnList = implode(', ', $columns);
            throw new RuntimeException("Cannot add unique constraint on {$table}({$columnList}) while duplicate records exist.");
        }
    }

    private function hasNonUniqueIndex(string $table, string $indexName): bool
    {
        foreach (Schema::getIndexes($table) as $index) {
            if (($index['name'] ?? null) === $indexName && ! ($index['unique'] ?? false)) {
                return true;
            }
        }

        return false;
    }
};
