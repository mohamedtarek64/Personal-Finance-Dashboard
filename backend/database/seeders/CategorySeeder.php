<?php

namespace Database\Seeders;

use App\Models\Category;
use App\Models\User;
use Illuminate\Database\Seeder;

class CategorySeeder extends Seeder
{
    public function run(): void
    {
        User::all()->each(function (User $user) {
            $definitions = [
                ['name' => 'Salary', 'type' => 'income', 'color' => '#10B981', 'icon' => 'ri-money-dollar-circle-line'],
                ['name' => 'Investments', 'type' => 'income', 'color' => '#3B82F6', 'icon' => 'ri-line-chart-line'],
                ['name' => 'Groceries', 'type' => 'expense', 'color' => '#F97316', 'icon' => 'ri-shopping-cart-line'],
                ['name' => 'Housing', 'type' => 'expense', 'color' => '#6366F1', 'icon' => 'ri-home-5-line'],
                ['name' => 'Transportation', 'type' => 'expense', 'color' => '#9333EA', 'icon' => 'ri-taxi-line'],
            ];

            foreach ($definitions as $definition) {
                Category::firstOrCreate(
                    [
                        'user_id' => $user->id,
                        'name' => $definition['name'],
                    ],
                    $definition + ['user_id' => $user->id]
                );
            }
        });
    }
}
