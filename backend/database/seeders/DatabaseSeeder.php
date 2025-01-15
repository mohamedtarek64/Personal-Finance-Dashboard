<?php

namespace Database\Seeders;

// use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use App\Models\User;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     *
     * @return void
     */
    public function run()
    {
        $users = User::factory(3)->create();

        $this->call(CategorySeeder::class);
        $this->call(BudgetSeeder::class);
        $this->call(GoalSeeder::class);
        $this->call(TransactionSeeder::class);

        // Ensure each user has at least one personal access token for dev usage.
        $users->each(function (User $user) {
            $user->createToken('dev-token');
        });
    }
}
