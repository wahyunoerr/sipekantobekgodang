<?php

use App\Models\User;
use Spatie\Permission\Models\Role;

test('login screen can be rendered', function () {
    $response = $this->get('/login');

    $response->assertStatus(200);
});

test('admins can authenticate using email via identifier auto detection', function () {
    $admin = User::factory()->create();
    $admin->assignRole(Role::findOrCreate('admin', 'web'));

    $response = $this->post('/login', [
        'identifier' => $admin->email,
        'password' => 'password',
    ]);

    $this->assertAuthenticatedAs($admin);
    $response->assertRedirect(route('dashboard'));
});

test('non-admins are rejected from email login with the same generic failure message', function () {
    $resident = User::factory()->create([
        'email' => 'warga@example.test',
        'nik' => '1471010101900099',
    ]);
    $resident->assignRole(Role::findOrCreate('warga', 'web'));

    $wrongPasswordResponse = $this->from('/login')->post('/login', [
        'identifier' => $resident->email,
        'password' => 'wrong-password',
    ]);
    $wrongPasswordMessage = session('errors')->first('identifier');

    $this->assertGuest();

    $this->from('/login')->post('/login', [
        'identifier' => $resident->email,
        'password' => 'password',
    ])->assertSessionHasErrors([
        'identifier' => $wrongPasswordMessage,
    ]);

    $this->assertGuest();
    $wrongPasswordResponse->assertRedirect('/login');
    expect($wrongPasswordMessage)->toBe(trans('auth.failed'));
});

test('residents can authenticate using nik via identifier auto detection', function () {
    $resident = User::factory()->create([
        'email' => null,
        'nik' => '1471010101900022',
    ]);
    $resident->assignRole(Role::findOrCreate('warga', 'web'));

    $this->post('/login', [
        'identifier' => '  1471010101900022  ',
        'password' => 'password',
    ])
        ->assertSessionHasNoErrors()
        ->assertRedirect(route('pengajuan.riwayat'));

    $this->assertAuthenticatedAs($resident);
});

test('admins are rejected from nik login via identifier auto detection', function () {
    $admin = User::factory()->create([
        'nik' => '1471010101900023',
    ]);
    $admin->assignRole(Role::findOrCreate('admin', 'web'));

    $this->from('/login')->post('/login', [
        'identifier' => '1471010101900023',
        'password' => 'password',
    ])->assertSessionHasErrors([
        'identifier' => trans('auth.failed'),
    ]);

    $this->assertGuest();
});

test('users can authenticate using legacy email field when admin', function () {
    $admin = User::factory()->create();
    $admin->assignRole(Role::findOrCreate('admin', 'web'));

    $response = $this->post('/login', [
        'email' => $admin->email,
        'password' => 'password',
    ]);

    $this->assertAuthenticatedAs($admin);
    $response->assertRedirect(route('dashboard'));
});

test('residents can authenticate using their 16-digit nik without email', function () {
    $resident = User::factory()->create([
        'email' => null,
        'nik' => '1471010101900002',
    ]);
    $resident->assignRole(Role::findOrCreate('warga', 'web'));

    $this->post('/login', [
        'login_type' => 'nik',
        'nik' => '1471010101900002',
        'password' => 'password',
    ])
        ->assertSessionHasNoErrors()
        ->assertRedirect(route('pengajuan.riwayat'));

    $this->assertAuthenticatedAs($resident);
});

test('admins are rejected from nik login with the same generic failure message', function () {
    $admin = User::factory()->create([
        'nik' => '1471010101900003',
    ]);
    $admin->assignRole(Role::findOrCreate('admin', 'web'));

    $wrongPasswordResponse = $this->from('/login')->post('/login', [
        'login_type' => 'nik',
        'nik' => '1471010101900003',
        'password' => 'wrong-password',
    ]);
    $wrongPasswordMessage = session('errors')->first('nik');

    $this->assertGuest();

    $this->from('/login')->post('/login', [
        'login_type' => 'nik',
        'nik' => '1471010101900003',
        'password' => 'password',
    ])->assertSessionHasErrors([
        'nik' => $wrongPasswordMessage,
    ]);

    $this->assertGuest();
    $wrongPasswordResponse->assertRedirect('/login');
    expect($wrongPasswordMessage)->toBe(trans('auth.failed'));
});

test('resident login throttling shares normalized key across email and identifier fields', function () {
    $email = 'ratelimit@example.test';

    for ($attempt = 0; $attempt < 5; $attempt++) {
        $field = $attempt % 2 === 0 ? 'email' : 'identifier';
        $this->from('/login')->post('/login', [
            $field => $email,
            'password' => 'wrong-password',
        ]);
    }

    $this->from('/login')->post('/login', [
        'identifier' => $email,
        'password' => 'wrong-password',
    ])->assertSessionHasErrors('identifier');

    expect(session('errors')->first('identifier'))->toContain('Too many login attempts');
});

test('users can not authenticate with invalid password', function () {
    $user = User::factory()->create();

    $this->post('/login', [
        'email' => $user->email,
        'password' => 'wrong-password',
    ]);

    $this->assertGuest();
});

test('users can logout', function () {
    $user = User::factory()->create();

    $response = $this->actingAs($user)->post('/logout');

    $this->assertGuest();
    $response->assertRedirect('/');
});

test('resident nik login trims surrounding whitespace and rejects wrong password', function () {
    $resident = User::factory()->create([
        'email' => null,
        'nik' => '1471010101900012',
    ]);
    $resident->assignRole(Role::findOrCreate('warga', 'web'));

    $this->from('/login')->post('/login', [
        'login_type' => 'nik',
        'nik' => '  1471010101900012  ',
        'password' => 'wrong-password',
    ])->assertSessionHasErrors('nik');
    $this->assertGuest();

    $this->post('/login', [
        'login_type' => 'nik',
        'nik' => '  1471010101900012  ',
        'password' => 'password',
    ])->assertSessionHasNoErrors()->assertRedirect(route('pengajuan.riwayat'));
    $this->assertAuthenticatedAs($resident);
});

test('nik login throttling shares normalized key across nik and identifier fields', function () {
    $nik = '1471010101900088';

    for ($attempt = 0; $attempt < 5; $attempt++) {
        $payload = $attempt % 2 === 0
            ? ['login_type' => 'nik', 'nik' => $nik, 'password' => 'wrong-password']
            : ['identifier' => $nik, 'password' => 'wrong-password'];
        $this->from('/login')->post('/login', $payload);
    }

    $this->from('/login')->post('/login', [
        'login_type' => 'nik',
        'nik' => $nik,
        'password' => 'wrong-password',
    ])->assertSessionHasErrors('nik');

    expect(session('errors')->first('nik'))->toContain('Too many login attempts');
});

test('login route enforces ip level throttle against cross nik password spraying', function () {
    for ($attempt = 0; $attempt < 30; $attempt++) {
        $nik = sprintf('147101010190%04d', $attempt);
        $this->post('/login', [
            'login_type' => 'nik',
            'nik' => $nik,
            'password' => 'wrong-password',
        ]);
    }

    $this->post('/login', [
        'login_type' => 'nik',
        'nik' => '1471010101909999',
        'password' => 'wrong-password',
    ])->assertStatus(429);
});

test('login rejects trailing newline in nik with indonesian error message', function () {
    $this->from('/login')->post('/login', [
        'login_type' => 'nik',
        'email' => '1471010101900012x',
        'password' => 'password',
    ])->assertSessionHasErrors([
        'email' => 'NIK harus terdiri dari 16 angka.',
    ]);
});
