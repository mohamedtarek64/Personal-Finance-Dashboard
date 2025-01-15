<?php

namespace App\Repositories;

use App\Models\Goal;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Database\Eloquent\ModelNotFoundException;

class GoalRepository
{
    protected Goal $model;

    public function __construct(Goal $model)
    {
        $this->model = $model;
    }

    public function paginateForUser(int $userId, array $filters = [], int $perPage = 15): LengthAwarePaginator
    {
        return $this->queryForUser($userId, $filters)
            ->orderBy('status')
            ->orderBy('target_date')
            ->paginate($perPage)
            ->withQueryString();
    }

    public function allForUser(int $userId, array $filters = []): Collection
    {
        return $this->queryForUser($userId, $filters)->get();
    }

    public function findForUser(int $userId, int $goalId): Goal
    {
        $goal = $this->model->where('user_id', $userId)->find($goalId);

        if (!$goal) {
            throw new ModelNotFoundException('Goal not found.');
        }

        return $goal;
    }

    public function create(array $attributes): Goal
    {
        return $this->model->create($attributes);
    }

    public function update(Goal $goal, array $attributes): Goal
    {
        $goal->fill($attributes);
        $goal->save();

        return $goal;
    }

    public function delete(Goal $goal): void
    {
        $goal->delete();
    }

    protected function queryForUser(int $userId, array $filters = []): Builder
    {
        return $this->model
            ->newQuery()
            ->where('user_id', $userId)
            ->when(isset($filters['status']), fn (Builder $query) => $query->where('status', $filters['status']))
            ->when(isset($filters['target_date_from']), fn (Builder $query) => $query->whereDate('target_date', '>=', $filters['target_date_from']))
            ->when(isset($filters['target_date_to']), fn (Builder $query) => $query->whereDate('target_date', '<=', $filters['target_date_to']));
    }
}
