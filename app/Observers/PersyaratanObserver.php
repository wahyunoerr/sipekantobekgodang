<?php

namespace App\Observers;

use App\Models\Persyaratan;

class PersyaratanObserver
{
    /**
     * Handle the Persyaratan "deleted" event.
     *
     * Pivot rows in persyaratan_has_jenis_surat are removed automatically
     * by the foreign key ON DELETE CASCADE constraint. This observer stays
     * registered in AppServiceProvider as an intentional no-op.
     */
    public function deleted(Persyaratan $requirement): void
    {
        //
    }
}
