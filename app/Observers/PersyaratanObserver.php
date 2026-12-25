<?php

namespace App\Observers;

use App\Models\Persyaratan;

class PersyaratanObserver
{
    /**
     * Handle the Persyaratan "deleted" event.
     * Clean up pivot entries
     */
    public function deleted(Persyaratan $requirement): void
    {
        $requirement->jenisSurats()->detach();
    }
}
