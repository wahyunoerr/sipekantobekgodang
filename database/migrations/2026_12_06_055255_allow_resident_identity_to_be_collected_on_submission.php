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
        Schema::table('users', function (Blueprint $table) {
            $table->string('nik', 16)->nullable()->change();
            $table->string('nokk', 16)->nullable()->change();
            $table->text('alamat')->nullable()->change();
            $table->enum('jenis_kelamin', ['L', 'P'])->nullable()->change();
            $table->string('tempat_lahir')->nullable()->change();
            $table->date('tanggal_lahir')->nullable()->change();
            $table->string('agama')->nullable()->change();
            $table->string('pekerjaan')->nullable()->change();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        if (DB::table('users')
            ->whereNull('nik')
            ->orWhereNull('nokk')
            ->orWhereNull('alamat')
            ->orWhereNull('jenis_kelamin')
            ->orWhereNull('tempat_lahir')
            ->orWhereNull('tanggal_lahir')
            ->orWhereNull('agama')
            ->orWhereNull('pekerjaan')
            ->exists()) {
            throw new RuntimeException('Cannot roll back nullable resident biodata while users have incomplete biodata.');
        }

        Schema::table('users', function (Blueprint $table) {
            $table->string('nik', 16)->change();
            $table->string('nokk', 16)->change();
            $table->text('alamat')->change();
            $table->enum('jenis_kelamin', ['L', 'P'])->change();
            $table->string('tempat_lahir')->change();
            $table->date('tanggal_lahir')->change();
            $table->string('agama')->change();
            $table->string('pekerjaan')->change();
        });
    }
};
