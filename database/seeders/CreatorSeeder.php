<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;
use Illuminate\Support\Facades\Hash;

class CreatorSeeder extends Seeder
{
    public function run(): void
    {
        $creator = User::updateOrCreate(
            ['email' => 'creator@flipplay.com'],
            [
                'name' => 'Creator FlipPlay',
                'password' => Hash::make('creator12345'),
            ]
        );

        // Mengatur role Creator secara langsung
        $creator->role = 'creator';
        $creator->save();
    }
}
