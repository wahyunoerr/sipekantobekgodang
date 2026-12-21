<?php

namespace Tests\Feature;

use App\Models\BerkasPengajuan;
use App\Models\JenisForm;
use App\Models\JenisSurat;
use App\Models\PengajuanSurat;
use App\Models\Persyaratan;
use App\Models\User;
use Illuminate\Database\QueryException;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Tests\TestCase;

class ProfileTest extends TestCase
{
    use RefreshDatabase;

    public function test_profile_page_is_displayed(): void
    {
        $user = User::factory()->create();

        $response = $this
            ->actingAs($user)
            ->get('/profile');

        $response->assertOk();
    }

    public function test_profile_information_can_be_updated(): void
    {
        $user = User::factory()->create();

        $response = $this
            ->actingAs($user)
            ->patch('/profile', [
                'name' => 'Test User',
                'email' => 'test@example.com',
            ]);

        $response
            ->assertSessionHasNoErrors()
            ->assertRedirect('/profile');

        $user->refresh();

        $this->assertSame('Test User', $user->name);
        $this->assertSame('test@example.com', $user->email);
        $this->assertNull($user->email_verified_at);
    }

    public function test_email_verification_status_is_unchanged_when_the_email_address_is_unchanged(): void
    {
        $user = User::factory()->create();

        $response = $this
            ->actingAs($user)
            ->patch('/profile', [
                'name' => 'Test User',
                'email' => $user->email,
            ]);

        $response
            ->assertSessionHasNoErrors()
            ->assertRedirect('/profile');

        $this->assertNotNull($user->refresh()->email_verified_at);
    }

    public function test_user_can_delete_their_account(): void
    {
        $user = User::factory()->create();

        $response = $this
            ->actingAs($user)
            ->delete('/profile', [
                'password' => 'password',
            ]);

        $response
            ->assertSessionHasNoErrors()
            ->assertRedirect('/');

        $this->assertGuest();
        $this->assertNull($user->fresh());
    }

    public function test_correct_password_must_be_provided_to_delete_account(): void
    {
        $user = User::factory()->create();

        $response = $this
            ->actingAs($user)
            ->from('/profile')
            ->delete('/profile', [
                'password' => 'wrong-password',
            ]);

        $response
            ->assertSessionHasErrors('password')
            ->assertRedirect('/profile');

        $this->assertNotNull($user->fresh());
    }

    public function test_user_cannot_delete_account_with_an_application_archive(): void
    {
        Storage::fake('private');
        $user = User::factory()->create();
        $jenisSurat = JenisSurat::create([
            'name' => 'Surat Keterangan',
            'form_id' => JenisForm::create(['name' => 'Surat Keterangan'])->id,
        ]);
        $persyaratan = Persyaratan::create(['name' => 'Kartu Keluarga']);
        $pengajuan = PengajuanSurat::create([
            'user_id' => $user->id,
            'jenis_surat_id' => $jenisSurat->id,
            'data_pemohon' => [],
            'status' => 'submitted',
        ]);
        $path = "pengajuan/{$pengajuan->uuid}/kartu-keluarga.pdf";
        Storage::disk('private')->put($path, 'arsip');
        $berkas = BerkasPengajuan::create([
            'pengajuan_surat_id' => $pengajuan->id,
            'persyaratan_id' => $persyaratan->id,
            'path' => $path,
            'nama_asli' => 'kartu-keluarga.pdf',
            'mime_type' => 'application/pdf',
            'ukuran' => 5,
        ]);

        $response = $this
            ->actingAs($user)
            ->delete('/profile', ['password' => 'password']);

        $response->assertSessionHasErrors('account')->assertRedirect('/profile');
        $this->assertAuthenticatedAs($user);
        $this->assertDatabaseHas('pengajuan_surats', ['id' => $pengajuan->id]);
        $this->assertDatabaseHas('berkas_pengajuans', ['id' => $berkas->id]);
        Storage::disk('private')->assertExists($path);
    }

    public function test_database_rejects_deleting_a_user_with_an_application_archive(): void
    {
        $user = User::factory()->create();
        $jenisSurat = JenisSurat::create([
            'name' => 'Surat Keterangan',
            'form_id' => JenisForm::create(['name' => 'Surat Keterangan'])->id,
        ]);
        $pengajuan = PengajuanSurat::create([
            'user_id' => $user->id,
            'jenis_surat_id' => $jenisSurat->id,
            'data_pemohon' => [],
            'status' => 'approved',
        ]);

        expect(fn () => DB::table('users')->where('id', $user->id)->delete())
            ->toThrow(QueryException::class);

        $this->assertDatabaseHas('pengajuan_surats', ['id' => $pengajuan->id]);
    }
}
