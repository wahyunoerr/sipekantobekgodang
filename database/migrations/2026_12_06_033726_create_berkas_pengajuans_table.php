<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('berkas_pengajuans', function (Blueprint $table) {
            $table->id();
            $table->foreignId('pengajuan_surat_id')->constrained('pengajuan_surats')->cascadeOnDelete();
            $table->foreignId('persyaratan_id')->constrained('persyaratans')->restrictOnDelete();
            $table->string('path');
            $table->string('nama_asli');
            $table->string('mime_type', 100);
            $table->unsignedInteger('ukuran');
            $table->timestamps();
            $table->unique(['pengajuan_surat_id', 'persyaratan_id']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('berkas_pengajuans');
    }
};
