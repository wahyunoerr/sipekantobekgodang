<?php

use App\Models\JenisForm;
use App\Models\JenisSurat;
use App\Models\Persyaratan;
use App\Models\User;
use Database\Seeders\DatabaseSeeder;
use Database\Seeders\RoleSeeder;
use Database\Seeders\UserSeeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Spatie\Permission\Models\Role;

function configureBootstrapAccounts(): void
{
    config([
        'services.bootstrap_accounts.admin.email' => 'admin@example.test',
        'services.bootstrap_accounts.admin.password' => 'admin-test-password',
        'services.bootstrap_accounts.warga.email' => 'warga@example.test',
        'services.bootstrap_accounts.warga.password' => 'warga-test-password',
    ]);
}

function seedBootstrapAccounts(object $testCase): void
{
    configureBootstrapAccounts();
    $testCase->seed(RoleSeeder::class);
    $testCase->seed(UserSeeder::class);
}

test('account seeders create configured admin and warga accounts idempotently', function () {
    configureBootstrapAccounts();

    $this->seed(RoleSeeder::class);
    $this->seed(UserSeeder::class);
    $this->seed(RoleSeeder::class);
    $this->seed(UserSeeder::class);

    $admin = User::where('email', 'admin@example.test')->firstOrFail();
    $warga = User::where('email', 'warga@example.test')->firstOrFail();

    expect(User::count())->toBe(2)
        ->and(Hash::check('admin-test-password', $admin->password))->toBeTrue()
        ->and($admin->roles->pluck('name')->all())->toBe(['admin'])
        ->and(Hash::check('warga-test-password', $warga->password))->toBeTrue()
        ->and($warga->roles->pluck('name')->all())->toBe(['warga'])
        ->and(Role::where('guard_name', 'web')->whereIn('name', ['admin', 'warga'])->count())->toBe(2);
});

test('database seeder provisions both configured accounts', function () {
    configureBootstrapAccounts();

    $this->seed(DatabaseSeeder::class);
    $pivotCount = DB::table('persyaratan_has_jenis_surat')->count();
    $this->seed(DatabaseSeeder::class);

    $admin = User::where('email', 'admin@example.test')->firstOrFail();
    $warga = User::where('email', 'warga@example.test')->firstOrFail();

    expect(User::count())->toBe(2)
        ->and(JenisForm::count())->toBe(15)
        ->and(Persyaratan::count())->toBe(11)
        ->and(JenisSurat::count())->toBe(15)
        ->and(DB::table('persyaratan_has_jenis_surat')->count())->toBe($pivotCount)
        ->and($admin->roles->pluck('name')->all())->toBe(['admin'])
        ->and($warga->roles->pluck('name')->all())->toBe(['warga'])
        ->and(Hash::check('admin-test-password', $admin->password))->toBeTrue()
        ->and(Hash::check('warga-test-password', $warga->password))->toBeTrue();
});

test('account seeder fails closed when any bootstrap credential is missing', function () {
    config([
        'services.bootstrap_accounts.admin.email' => 'admin@example.test',
        'services.bootstrap_accounts.admin.password' => 'admin-test-password',
        'services.bootstrap_accounts.warga.email' => 'warga@example.test',
        'services.bootstrap_accounts.warga.password' => '',
    ]);

    $this->seed(RoleSeeder::class);

    expect(fn () => $this->seed(UserSeeder::class))
        ->toThrow(RuntimeException::class, 'Bootstrap account credentials are not configured.');

    $this->assertDatabaseCount('users', 0);
});

test('account seeder rejects the same email for admin and warga', function () {
    config([
        'services.bootstrap_accounts.admin.email' => 'same@example.test',
        'services.bootstrap_accounts.admin.password' => 'admin-test-password',
        'services.bootstrap_accounts.warga.email' => 'SAME@example.test',
        'services.bootstrap_accounts.warga.password' => 'warga-test-password',
    ]);

    $this->seed(RoleSeeder::class);

    expect(fn () => $this->seed(UserSeeder::class))
        ->toThrow(RuntimeException::class, 'Bootstrap account emails must be different.');

    $this->assertDatabaseCount('users', 0);
});

test('database seeder creates no partial accounts when bootstrap credentials are missing', function () {
    config([
        'services.bootstrap_accounts.admin.email' => 'admin@example.test',
        'services.bootstrap_accounts.admin.password' => '',
        'services.bootstrap_accounts.warga.email' => 'warga@example.test',
        'services.bootstrap_accounts.warga.password' => 'warga-test-password',
    ]);

    expect(fn () => $this->seed(DatabaseSeeder::class))
        ->toThrow(RuntimeException::class, 'Bootstrap account credentials are not configured.');

    $this->assertDatabaseCount('users', 0);
});

test('account seeder does not modify an existing matching account', function () {
    configureBootstrapAccounts();
    $this->seed(RoleSeeder::class);
    Role::firstOrCreate(['name' => 'user', 'guard_name' => 'web']);

    $existingAdmin = User::factory()->create([
        'email' => 'admin@example.test',
        'password' => 'existing-password',
    ]);
    $existingAdmin->assignRole('user');

    $this->seed(UserSeeder::class);

    expect(User::count())->toBe(2)
        ->and(User::where('email', 'admin@example.test')->count())->toBe(1)
        ->and(Hash::check('existing-password', $existingAdmin->fresh()->password))->toBeTrue()
        ->and($existingAdmin->fresh()->roles->pluck('name')->all())->toBe(['user']);
});

test('seeded administrator can authenticate with configured credentials', function () {
    seedBootstrapAccounts($this);

    $this->post('/login', [
        'email' => 'admin@example.test',
        'password' => 'admin-test-password',
    ])->assertRedirect(route('dashboard'));

    $this->assertAuthenticatedAs(User::where('email', 'admin@example.test')->firstOrFail());
});

test('seeded warga cannot authenticate with email and must use nik', function () {
    config([
        'services.bootstrap_accounts.warga.nik' => '1471010101900054',
    ]);
    seedBootstrapAccounts($this);
    $warga = User::where('email', 'warga@example.test')->firstOrFail();

    $this->from('/login')->post('/login', [
        'identifier' => 'warga@example.test',
        'password' => 'warga-test-password',
    ])->assertSessionHasErrors([
        'identifier' => trans('auth.failed'),
    ]);
    $this->assertGuest();

    $this->post('/login', [
        'identifier' => $warga->nik,
        'password' => 'warga-test-password',
    ])->assertRedirect(route('pengajuan.riwayat'));

    $this->assertAuthenticatedAs($warga);
});

test('account seeder provisions warga with nik only when warga email is omitted', function () {
    config([
        'services.bootstrap_accounts.admin.email' => 'admin@example.test',
        'services.bootstrap_accounts.admin.password' => 'admin-test-password',
        'services.bootstrap_accounts.warga.email' => '',
        'services.bootstrap_accounts.warga.nik' => '1471010101900055',
        'services.bootstrap_accounts.warga.password' => 'warga-nik-password',
    ]);

    $this->seed(RoleSeeder::class);
    $this->seed(UserSeeder::class);

    $warga = User::where('nik', '1471010101900055')->firstOrFail();

    expect($warga->email)->toBeNull()
        ->and($warga->hasRole('warga'))->toBeTrue();

    $this->post('/login', [
        'login_type' => 'nik',
        'nik' => '1471010101900055',
        'password' => 'warga-nik-password',
    ])->assertRedirect(route('pengajuan.riwayat'));

    $this->assertAuthenticatedAs($warga);
});

test('account seeder rejects invalid warga nik format', function () {
    config([
        'services.bootstrap_accounts.admin.email' => 'admin@example.test',
        'services.bootstrap_accounts.admin.password' => 'admin-test-password',
        'services.bootstrap_accounts.warga.email' => '',
        'services.bootstrap_accounts.warga.nik' => '12345',
        'services.bootstrap_accounts.warga.password' => 'warga-nik-password',
    ]);

    $this->seed(RoleSeeder::class);

    expect(fn () => $this->seed(UserSeeder::class))
        ->toThrow(RuntimeException::class, 'Bootstrap warga NIK must be 16 digits.');
});

test('account seeder rejects warga nik that matches an existing admin account', function () {
    $this->seed(RoleSeeder::class);
    $admin = User::factory()->create([
        'email' => 'admin@example.test',
        'nik' => '1471010101900099',
    ]);
    $admin->assignRole('admin');

    config([
        'services.bootstrap_accounts.admin.email' => 'admin@example.test',
        'services.bootstrap_accounts.admin.password' => 'admin-test-password',
        'services.bootstrap_accounts.warga.email' => '',
        'services.bootstrap_accounts.warga.nik' => '1471010101900099',
        'services.bootstrap_accounts.warga.password' => 'warga-nik-password',
    ]);

    expect(fn () => $this->seed(UserSeeder::class))
        ->toThrow(RuntimeException::class, 'Bootstrap warga NIK must not match an admin account.');
});

test('account seeder provisions admin only when all warga bootstrap credentials are empty', function () {
    config([
        'services.bootstrap_accounts.admin.email' => 'admin@example.test',
        'services.bootstrap_accounts.admin.password' => 'admin-test-password',
        'services.bootstrap_accounts.warga.email' => '',
        'services.bootstrap_accounts.warga.nik' => '',
        'services.bootstrap_accounts.warga.password' => '',
    ]);

    $this->seed(RoleSeeder::class);
    $this->seed(UserSeeder::class);

    $admin = User::where('email', 'admin@example.test')->firstOrFail();

    expect(User::count())->toBe(1)
        ->and($admin->hasRole('admin'))->toBeTrue()
        ->and(Hash::check('admin-test-password', $admin->password))->toBeTrue();
});

test('account seeder rejects partially configured warga bootstrap credentials', function (array $wargaConfig) {
    config([
        'services.bootstrap_accounts.admin.email' => 'admin@example.test',
        'services.bootstrap_accounts.admin.password' => 'admin-test-password',
        'services.bootstrap_accounts.warga.email' => $wargaConfig['email'],
        'services.bootstrap_accounts.warga.nik' => $wargaConfig['nik'],
        'services.bootstrap_accounts.warga.password' => $wargaConfig['password'],
    ]);

    $this->seed(RoleSeeder::class);

    expect(fn () => $this->seed(UserSeeder::class))
        ->toThrow(RuntimeException::class, 'Bootstrap account credentials are not configured.');

    $this->assertDatabaseCount('users', 0);
})->with([
    'email only' => [['email' => 'warga@example.test', 'nik' => '', 'password' => '']],
    'nik only' => [['email' => '', 'nik' => '1471010101900055', 'password' => '']],
    'password only' => [['email' => '', 'nik' => '', 'password' => 'warga-test-password']],
]);
