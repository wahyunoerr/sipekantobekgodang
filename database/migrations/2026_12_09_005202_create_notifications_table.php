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
        Schema::create('notifications', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->cascadeOnDelete();
            $table->string('type', 50); // pengajuan_submitted, pengajuan_approved, pengajuan_rejected, pengajuan_processing, pengajuan_data_corrected
            $table->string('title', 255);
            $table->text('message');
            $table->morphs('notifiable'); // polymorphic: pengajuan_surat, user, etc.
            $table->json('data')->nullable(); // additional data (pengajuan_id, status, etc.)
            $table->timestamp('read_at')->nullable();
            $table->timestamps();

            $table->index(['user_id', 'read_at']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('notifications');
    }
};
