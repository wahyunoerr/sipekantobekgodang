<?php

namespace App\Traits;

use App\Models\Notification;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

trait HasNotifications
{
    public function notifications(): HasMany
    {
        return $this->hasMany(Notification::class, 'user_id')
            ->orderByDesc('created_at');
    }

    public function unreadNotifications(): HasMany
    {
        return $this->notifications()->whereNull('read_at');
    }

    public function notify(
        string $type,
        array $data = [],
        ?string $title = null,
        ?string $message = null,
        ?Model $notifiable = null,
    ): Notification {
        $target = $notifiable ?? $this;

        return $this->notifications()->create([
            'type' => $type,
            'title' => $title ?? $type,
            'message' => $message ?? '',
            'notifiable_type' => $target->getMorphClass(),
            'notifiable_id' => $target->getKey(),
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
