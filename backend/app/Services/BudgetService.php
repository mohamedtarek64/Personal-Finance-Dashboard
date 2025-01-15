<?php

namespace App\Services;

use App\Models\Budget;
use App\Repositories\BudgetRepository;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Database\Eloquent\ModelNotFoundException;
use Illuminate\Support\Arr;
use Illuminate\Support\Facades\DB;

class BudgetService
{
    protected BudgetRepository $repository;

    public function __construct(BudgetRepository $repository)
    {
        $this->repository = $repository;
    }

    public function paginateForUser(int $userId, array $filters = []): LengthAwarePaginator
    {
        return $this->repository->paginateForUser($userId, $filters);
    }

    public function listForUser(int $userId, array $filters = []): Collection
    {
        return $this->repository->allForUser($userId, $filters);
    }

    public function findForUser(int $userId, int $budgetId): Budget
    {
        return $this->repository->findForUser($userId, $budgetId);
    }

    public function createForUser(int $userId, array $data): Budget
    {
        $payload = Arr::except($data, ['category']);
        $payload['user_id'] = $userId;

        return DB::transaction(fn () => $this->repository->create($payload));
    }

    public function updateForUser(int $userId, int $budgetId, array $data): Budget
    {
        $budget = $this->repository->findForUser($userId, $budgetId);

        return DB::transaction(fn () => $this->repository->update($budget, $data));
    }

    public function deleteForUser(int $userId, int $budgetId): void
    {
        $budget = $this->repository->findForUser($userId, $budgetId);

        DB::transaction(fn () => $this->repository->delete($budget));
    }
}

