<?php

namespace App\Providers;

use App\Models\Persyaratan;
use App\Observers\PersyaratanObserver;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        Persyaratan::observe(PersyaratanObserver::class);
    }
}
