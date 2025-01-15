<?php

namespace App\Services;

use App\Models\Transaction;
use App\Repositories\TransactionRepository;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Database\Eloquent\ModelNotFoundException;
use Illuminate\Support\Arr;
use Illuminate\Support\Facades\DB;

class TransactionService
{
    private TransactionRepository $repository;

    public function __construct(TransactionRepository $repository)
    {
        $this->repository = $repository;
    }

    public function listForUser(int $userId, array $filters = []): LengthAwarePaginator
    {
        return $this->repository->paginateForUser($userId, $filters);
    }

    public function createForUser(int $userId, array $data): Transaction
    {
        $payload = Arr::except($data, ['category']);
        $payload['user_id'] = $userId;

        return DB::transaction(fn () => $this->repository->create($payload));
    }

    public function findForUser(int $userId, int $transactionId): Transaction
    {
        $transaction = $this->repository->findForUser($userId, $transactionId);

        if (!$transaction) {
            throw new ModelNotFoundException('Transaction not found.');
        }

        return $transaction;
    }

    public function updateForUser(int $userId, int $transactionId, array $data): Transaction
    {
        $transaction = $this->findForUser($userId, $transactionId);

        $payload = Arr::except($data, ['category']);

        return DB::transaction(function () use ($transaction, $payload) {
            $transaction->fill($payload);
            $transaction->save();

            return $transaction;
        });
    }

    public function deleteForUser(int $userId, int $transactionId): void
    {
        $transaction = $this->findForUser($userId, $transactionId);
        $transaction->delete();
    }

    public function summarizeForUser(int $userId, array $filters = []): Collection
    {
        return $this->repository->summariesForUser($userId, $filters);
    }
}
