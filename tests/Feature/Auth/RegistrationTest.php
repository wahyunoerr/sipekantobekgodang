<?php

use App\Models\User;

test('registration screen can be rendered', function () {
    $response = $this->get('/register');

    $response->assertStatus(200);
});

test('new users can register with nik and optional email', function () {
    $response = $this->post('/register', [
        'name' => 'Test User',
        'nik' => '1471010101900001',
        'nokk' => '1471010101900001',
        'email' => '',
        'password' => 'password',
        'password_confirmation' => 'password',
    ]);

    $this->assertAuthenticated();
    $response->assertRedirect(route('pengajuan.riwayat'));

    $user = User::where('nik', '1471010101900001')->firstOrFail();
    expect($user->email)->toBeNull()
        ->and($user->nokk)->toBe('1471010101900001')
        ->and($user->hasRole('warga'))->toBeTrue();
});

test('registration requires a valid unique 16-digit nik', function () {
    $this->post('/register', [
        'name' => 'Without NIK',
        'email' => 'without-nik@example.test',
        'password' => 'password',
        'password_confirmation' => 'password',
    ])->assertSessionHasErrors('nik');

    $this->post('/register', [
        'name' => 'Short NIK',
        'nik' => '12345',
        'password' => 'password',
        'password_confirmation' => 'password',
    ])->assertSessionHasErrors('nik');

    $this->assertGuest();
});
