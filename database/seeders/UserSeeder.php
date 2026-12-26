<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class UserSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $rawAdmin = config('services.bootstrap_accounts.admin');
        $rawResident = config('services.bootstrap_accounts.warga');

        $adminEmail = is_array($rawAdmin) ? trim((string) ($rawAdmin['email'] ?? '')) : '';
        $adminPassword = is_array($rawAdmin) ? ($rawAdmin['password'] ?? null) : null;

        if ($adminEmail === '' || filter_var($adminEmail, FILTER_VALIDATE_EMAIL) === false
            || ! is_string($adminPassword) || trim($adminPassword) === '') {
            throw new \RuntimeException('Bootstrap account credentials are not configured.');
        }

        $residentEmail = is_array($rawResident) ? trim((string) ($rawResident['email'] ?? '')) : '';
        $residentNik = is_array($rawResident) ? trim((string) ($rawResident['nik'] ?? '')) : '';
        $residentPassword = is_array($rawResident) ? ($rawResident['password'] ?? null) : null;

        $hasResidentPassword = $residentPassword !== null && $residentPassword !== '';
        $shouldSeedResident = $residentEmail !== '' || $residentNik !== '' || $hasResidentPassword;

        $normalizedAdminEmail = mb_strtolower($adminEmail);

        $accounts = [
            'admin' => [
                'lookup' => ['email' => $normalizedAdminEmail],
                'attributes' => [
                    'name' => 'Administrator',
                    'password' => $adminPassword,
                    'email_verified_at' => now(),
                ],
            ],
        ];

        if ($shouldSeedResident) {
            if (($residentEmail === '' && $residentNik === '')
                || ! is_string($residentPassword) || trim($residentPassword) === '') {
                throw new \RuntimeException('Bootstrap account credentials are not configured.');
            }

            if ($residentEmail !== '' && filter_var($residentEmail, FILTER_VALIDATE_EMAIL) === false) {
                throw new \RuntimeException('Bootstrap account credentials are not configured.');
            }

            if ($residentNik !== '' && preg_match('/\A\d{16}\z/', $residentNik) !== 1) {
                throw new \RuntimeException('Bootstrap warga NIK must be 16 digits.');
            }

            if ($residentNik !== '') {
                $existingUserWithNik = User::query()->where('nik', $residentNik)->first();
                if ($existingUserWithNik !== null && $existingUserWithNik->hasRole('admin')) {
                    throw new \RuntimeException('Bootstrap warga NIK must not match an admin account.');
                }
            }

            $normalizedResidentEmail = $residentEmail !== '' ? mb_strtolower($residentEmail) : null;

            if ($normalizedResidentEmail !== null && $normalizedAdminEmail === $normalizedResidentEmail) {
                throw new \RuntimeException('Bootstrap account emails must be different.');
            }

            if ($normalizedResidentEmail !== null) {
                $configuredEmails = User::query()
                    ->whereIn('email', [$normalizedAdminEmail, $normalizedResidentEmail])
                    ->pluck('email')
                    ->map(fn (string $email): string => mb_strtolower($email));

                if ($configuredEmails->count() !== $configuredEmails->unique()->count()) {
                    throw new \RuntimeException('Bootstrap account emails must be different.');
                }
            }

            $accounts['warga'] = [
                'lookup' => $normalizedResidentEmail !== null
                    ? ['email' => $normalizedResidentEmail]
                    : ['nik' => $residentNik],
                'attributes' => array_filter([
                    'name' => 'Warga',
                    'password' => $residentPassword,
                    'email_verified_at' => $normalizedResidentEmail !== null ? now() : null,
                    'nik' => $residentNik !== '' ? $residentNik : null,
                ], fn (mixed $value): bool => $value !== null),
            ];
        }

        DB::transaction(function () use ($accounts): void {
            foreach ($accounts as $role => $accountData) {
                try {
                    $user = User::firstOrCreate(
                        $accountData['lookup'],
                        $accountData['attributes'],
                    );

                    if ($user->wasRecentlyCreated) {
                        $user->assignRole($role);
                    }
                } catch (\Throwable) {
                    throw new \RuntimeException('Bootstrap account provisioning failed.');
                }
            }
        });
    }
}
