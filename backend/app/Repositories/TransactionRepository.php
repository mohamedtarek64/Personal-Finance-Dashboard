<?php

namespace App\Repositories;

use App\Models\Transaction;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;

class TransactionRepository
{
    private Transaction $model;

    public function __construct(Transaction $model)
    {
        $this->model = $model;
    }

    public function paginateForUser(int $userId, array $filters = [], int $perPage = 15): LengthAwarePaginator
    {
        return $this->queryForUser($userId, $filters)
            ->orderByDesc('occurred_on')
            ->orderByDesc('created_at')
            ->paginate($perPage)
            ->withQueryString();
    }

    public function findForUser(int $userId, int $transactionId): ?Transaction
    {
        return $this->model->where('user_id', $userId)->find($transactionId);
    }

    public function create(array $attributes): Transaction
    {
        return $this->model->create($attributes);
    }

    public function summariesForUser(int $userId, array $filters = []): Collection
    {
        $query = $this->queryForUser($userId, $filters)
            ->selectRaw('type, SUM(amount) as total_amount, COUNT(*) as total_count')
            ->groupBy('type');

        return $query->get();
    }

    protected function queryForUser(int $userId, array $filters = []): Builder
    {
        return $this->model
            ->newQuery()
            ->with(['category'])
            ->where('user_id', $userId)
            ->when(isset($filters['type']), fn (Builder $query) => $query->where('type', $filters['type']))
            ->when(isset($filters['category_id']), fn (Builder $query) => $query->where('category_id', $filters['category_id']))
            ->when(isset($filters['date_from']), fn (Builder $query) => $query->whereDate('occurred_on', '>=', $filters['date_from']))
            ->when(isset($filters['date_to']), fn (Builder $query) => $query->whereDate('occurred_on', '<=', $filters['date_to']))
            ->when(isset($filters['search']), function (Builder $query) use ($filters) {
                $search = $filters['search'];
                $query->where(function (Builder $inner) use ($search) {
                    $inner->where('notes', 'like', "%{$search}%")
                        ->orWhere('reference', 'like', "%{$search}%");
                });
            });
    }
}
