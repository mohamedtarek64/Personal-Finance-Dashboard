<?php

namespace App\Repositories;

use App\Models\Budget;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Database\Eloquent\ModelNotFoundException;

class BudgetRepository
{
    protected Budget $model;

    public function __construct(Budget $model)
    {
        $this->model = $model;
    }

    public function paginateForUser(int $userId, array $filters = [], int $perPage = 15): LengthAwarePaginator
    {
        return $this->queryForUser($userId, $filters)
            ->orderByDesc('period_start')
            ->paginate($perPage)
            ->withQueryString();
    }

    public function allForUser(int $userId, array $filters = []): Collection
    {
        return $this->queryForUser($userId, $filters)->get();
    }

    public function findForUser(int $userId, int $budgetId): Budget
    {
        $budget = $this->model->where('user_id', $userId)->find($budgetId);

        if (!$budget) {
            throw new ModelNotFoundException('Budget not found.');
        }

        return $budget;
    }

    public function create(array $attributes): Budget
    {
        return $this->model->create($attributes);
    }

    public function update(Budget $budget, array $attributes): Budget
    {
        $budget->fill($attributes);
        $budget->save();

        return $budget;
    }

    public function delete(Budget $budget): void
    {
        $budget->delete();
    }

    protected function queryForUser(int $userId, array $filters = []): Builder
    {
        return $this->model
            ->newQuery()
            ->with('category')
            ->where('user_id', $userId)
            ->when(isset($filters['category_id']), fn (Builder $query) => $query->where('category_id', $filters['category_id']))
            ->when(isset($filters['is_active']), fn (Builder $query) => $query->where('is_active', (bool) $filters['is_active']))
            ->when(isset($filters['period_start']), fn (Builder $query) => $query->whereDate('period_start', '>=', $filters['period_start']))
            ->when(isset($filters['period_end']), fn (Builder $query) => $query->whereDate('period_end', '<=', $filters['period_end']));
    }
}
