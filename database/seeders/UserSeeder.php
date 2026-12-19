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
        $accounts = [
            'admin' => config('services.bootstrap_accounts.admin'),
            'warga' => config('services.bootstrap_accounts.warga'),
        ];

        foreach ($accounts as $role => $credentials) {
            $email = is_array($credentials) ? trim((string) ($credentials['email'] ?? '')) : '';
            $password = is_array($credentials) ? ($credentials['password'] ?? null) : null;

            if ($email === '' || filter_var($email, FILTER_VALIDATE_EMAIL) === false
                || ! is_string($password) || trim($password) === '') {
                throw new \RuntimeException('Bootstrap account credentials are not configured.');
            }

            $accounts[$role] = [
                'email' => mb_strtolower($email),
                'password' => $password,
            ];
        }

        if ($accounts['admin']['email'] === $accounts['warga']['email']) {
            throw new \RuntimeException('Bootstrap account emails must be different.');
        }

        $configuredEmails = User::query()
            ->whereIn('email', [$accounts['admin']['email'], $accounts['warga']['email']])
            ->pluck('email')
            ->map(fn (string $email): string => mb_strtolower($email));

        if ($configuredEmails->count() !== $configuredEmails->unique()->count()) {
            throw new \RuntimeException('Bootstrap account emails must be different.');
        }

        DB::transaction(function () use ($accounts): void {
            foreach ($accounts as $role => $credentials) {
                try {
                    $user = User::firstOrCreate(
                        ['email' => $credentials['email']],
                        [
                            'name' => $role === 'admin' ? 'Administrator' : 'Warga',
                            'password' => $credentials['password'],
                            'email_verified_at' => now(),
                        ],
                    );

                    if ($user->wasRecentlyCreated) {
                        $user->assignRole($role);
                    }
                } catch (\Throwable $exception) {
                    throw new \RuntimeException('Bootstrap account provisioning failed.', previous: $exception);
                }
            }
        });
    }
}
