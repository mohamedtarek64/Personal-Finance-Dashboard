<?php

namespace App\Services;

use App\Models\Goal;
use App\Repositories\GoalRepository;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Support\Facades\DB;

class GoalService
{
    private GoalRepository $repository;

    public function __construct(GoalRepository $repository)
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

    public function findForUser(int $userId, int $goalId): Goal
    {
        return $this->repository->findForUser($userId, $goalId);
    }

    public function createForUser(int $userId, array $data): Goal
    {
        $data['user_id'] = $userId;

        return DB::transaction(fn () => $this->repository->create($data));
    }

    public function updateForUser(int $userId, int $goalId, array $data): Goal
    {
        $goal = $this->repository->findForUser($userId, $goalId);

        return DB::transaction(fn () => $this->repository->update($goal, $data));
    }

    public function deleteForUser(int $userId, int $goalId): void
    {
        $goal = $this->repository->findForUser($userId, $goalId);

        DB::transaction(fn () => $this->repository->delete($goal));
    }
}
