<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use PHPOpenSourceSaver\JWTAuth\Contracts\JWTSubject;

class User extends Authenticatable implements JWTSubject
{
    use HasFactory, Notifiable;

    protected $fillable = [
        'name',
        'email',
        'password',
    ];

    protected $hidden = [
        'password',
        'remember_token',
    ];

    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password' => 'hashed',
        ];
    }

    // JWT: Mengambil ID pengguna
    public function getJWTIdentifier()
    {
        return $this->getKey();
    }

    // JWT: Informasi tambahan dalam token
    public function getJWTCustomClaims(): array
    {
        return [];
    }

    // Relasi many-to-many dengan Media
    public function mediaCollection(): BelongsToMany
    {
        return $this->belongsToMany(Media::class)
                    ->withTimestamps();
    }
}
