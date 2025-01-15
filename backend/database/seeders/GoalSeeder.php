<?php

namespace Database\Seeders;

use App\Models\Goal;
use App\Models\User;
use Illuminate\Database\Seeder;

class GoalSeeder extends Seeder
{
    public function run(): void
    {
        User::all()->each(function (User $user) {
            $definitions = [
                [
                    'name' => 'Emergency Fund',
                    'description' => 'Build a safety net covering three months of living expenses.',
                    'target_amount' => 6000,
                    'current_amount' => 2100,
                    'target_date' => now()->addMonths(9),
                    'status' => 'in_progress',
                ],
                [
                    'name' => 'New Car Down Payment',
                    'description' => 'Save for a hybrid SUV deposit.',
                    'target_amount' => 8000,
                    'current_amount' => 4200,
                    'target_date' => now()->addYear(),
                    'status' => 'in_progress',
                ],
                [
                    'name' => 'Weekend Getaway',
                    'description' => 'Relaxing long weekend trip once the budget allows.',
                    'target_amount' => 1500,
                    'current_amount' => 1500,
                    'target_date' => now()->addMonths(2),
                    'status' => 'completed',
                ],
            ];

            foreach ($definitions as $definition) {
                Goal::updateOrCreate(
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
