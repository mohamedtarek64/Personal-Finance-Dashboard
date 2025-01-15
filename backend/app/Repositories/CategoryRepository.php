<?php

namespace App\Repositories;

use App\Models\Category;
use Illuminate\Database\Eloquent\Collection;
use Illuminate\Database\Eloquent\ModelNotFoundException;

class CategoryRepository
{
    private Category $model;

    public function __construct(Category $model)
    {
        $this->model = $model;
    }

    public function allForUser(int $userId, array $filters = []): Collection
    {
        return $this->model
            ->newQuery()
            ->where('user_id', $userId)
            ->when(isset($filters['type']), fn ($query) => $query->where('type', $filters['type']))
            ->orderBy('name')
            ->get();
    }

    public function create(array $attributes): Category
    {
        return $this->model->create($attributes);
    }

    public function findForUser(int $userId, int $categoryId): Category
    {
        $category = $this->model->where('user_id', $userId)->find($categoryId);

        if (!$category) {
            throw new ModelNotFoundException('Category not found.');
        }

        return $category;
    }

    public function update(Category $category, array $attributes): Category
    {
        $category->fill($attributes);
        $category->save();

        return $category;
    }

    public function delete(Category $category): void
    {
        $category->delete();
    }
}
