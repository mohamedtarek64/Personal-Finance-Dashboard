<?php

namespace Database\Seeders;

use App\Models\Budget;
use App\Models\Category;
use App\Models\User;
use Carbon\CarbonImmutable;
use Illuminate\Database\Seeder;

class BudgetSeeder extends Seeder
{
    public function run(): void
    {
        $periodStart = CarbonImmutable::now()->startOfMonth();
        $periodEnd = $periodStart->endOfMonth();

        User::with(['categories' => function ($query) {
            $query->where('type', 'expense');
        }])->get()->each(function (User $user) use ($periodStart, $periodEnd) {
            $expenseCategories = $user->categories;

            if ($expenseCategories->isEmpty()) {
                $expenseCategories = Category::factory()->count(3)->create([
                    'user_id' => $user->id,
                    'type' => 'expense',
                ]);
            }

            $definitions = [
                ['name' => 'Housing & Utilities', 'amount' => 1800, 'alert_threshold' => 0.8],
                ['name' => 'Food & Groceries', 'amount' => 600, 'alert_threshold' => 0.75],
                ['name' => 'Transportation', 'amount' => 320, 'alert_threshold' => 0.7],
            ];

            foreach ($definitions as $index => $definition) {
                $category = $expenseCategories[$index % $expenseCategories->count()];

                Budget::updateOrCreate(
                    [
                        'user_id' => $user->id,
                        'category_id' => $category->id,
                        'name' => $definition['name'],
                        'period_start' => $periodStart,
                    ],
                    [
                        'amount' => $definition['amount'],
                        'period_end' => $periodEnd,
                        'alert_threshold' => $definition['alert_threshold'],
                        'is_active' => true,
                    ]
                );
            }
        });
    }
}
