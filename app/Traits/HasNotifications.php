<?php

namespace App\Traits;

use App\Models\Notification;
use Illuminate\Database\Eloquent\Relations\MorphMany;

trait HasNotifications
{
    public function notifications(): MorphMany
    {
        return $this->morphMany(Notification::class, 'notifiable')
            ->orderByDesc('created_at');
    }

    public function unreadNotifications(): MorphMany
    {
        return $this->notifications()->whereNull('read_at');
    }

    public function notify(string $type, array $data = []): Notification
    {
        return $this->notifications()->create([
            'type' => $type,
            'data' => $data,
        ]);
    }

    public function markNotificationsAsRead(): int
    {
        return $this->unreadNotifications()->update(['read_at' => now()]);
    }

    public function getUnreadNotificationsCountAttribute(): int
    {
        return $this->unreadNotifications()->count();
    }
}
