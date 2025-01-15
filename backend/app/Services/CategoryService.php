<?php

namespace App\Services;

use App\Http\Requests\CategoryRequest;
use App\Models\Category;
use App\Repositories\CategoryRepository;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Support\Facades\DB;

class CategoryService
{
    private CategoryRepository $repository;

    public function __construct(CategoryRepository $repository)
    {
        $this->repository = $repository;
    }

    public function listForUser(int $userId, array $filters = []): Collection
    {
        return $this->repository->allForUser($userId, $filters);
    }

    public function createForUser(int $userId, array $data): Category
    {
        return DB::transaction(function () use ($userId, $data) {
            return $this->repository->create([
                'user_id' => $userId,
                ...$data,
            ]);
        });
    }

    public function updateForUser(int $userId, int $categoryId, array $data): Category
    {
        $category = $this->repository->findForUser($userId, $categoryId);

        return DB::transaction(
            fn () => $this->repository->update($category, $data)
        );
    }

    public function deleteForUser(int $userId, int $categoryId): void
    {
        $category = $this->repository->findForUser($userId, $categoryId);

        DB::transaction(fn () => $this->repository->delete($category));
    }
}
