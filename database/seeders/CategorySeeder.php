<?php

namespace Database\Seeders;

use App\Models\Category;
use App\Models\User;
use Illuminate\Database\Seeder;

class CategorySeeder extends Seeder
{
    /**
     * Default categories for all users.
     */
    public static function getDefaultCategories(): array
    {
        return [
            'Храна',
            'Транспорт',
            'Забавления',
            'Заплата',
            'Други',
        ];
    }

    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $categories = self::getDefaultCategories();

        // Create default categories for all existing users
        $users = User::all();
        foreach ($users as $user) {
            foreach ($categories as $name) {
                Category::firstOrCreate([
                    'name' => $name,
                    'user_id' => $user->id,
                ]);
            }
        }
    }
}
