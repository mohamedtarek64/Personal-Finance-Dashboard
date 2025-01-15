<?php

namespace Database\Seeders;

use App\Models\Category;
use App\Models\Transaction;
use App\Models\User;
use Illuminate\Database\Seeder;

class TransactionSeeder extends Seeder
{
    public function run(): void
    {
        User::with('categories')->get()->each(function (User $user) {
            $categoriesByType = $user->categories->groupBy('type');

            Transaction::factory()
                ->count(20)
                ->make()
                ->each(function (Transaction $transaction) use ($user, $categoriesByType) {
                    $categories = $categoriesByType->get($transaction->type) ?? collect();
                    $transaction->user_id = $user->id;
                    $transaction->category_id = $categories->isNotEmpty()
                        ? $categories->random()->id
                        : Category::factory()->create([
                            'user_id' => $user->id,
                            'type' => $transaction->type,
                        ])->id;

                    $transaction->save();
                });
        });
    }
}
