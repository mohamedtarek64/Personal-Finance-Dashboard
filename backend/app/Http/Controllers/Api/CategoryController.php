<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\CategoryRequest;
use App\Http\Resources\CategoryResource;
use App\Services\CategoryService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\ResourceCollection;
use Symfony\Component\HttpFoundation\Response;

class CategoryController extends Controller
{
    private CategoryService $service;

    public function __construct(CategoryService $service)
    {
        $this->service = $service;
    }

    public function index(Request $request): ResourceCollection
    {
        $categories = $this->service->listForUser(
            $request->user()->id,
            $request->only(['type'])
        );

        return CategoryResource::collection($categories);
    }

    public function store(CategoryRequest $request): JsonResponse
    {
        $category = $this->service->createForUser(
            $request->user()->id,
            $request->validated()
        );

        return (new CategoryResource($category))
            ->response()
            ->setStatusCode(Response::HTTP_CREATED);
    }

    public function update(CategoryRequest $request, int $category): CategoryResource
    {
        $categoryModel = $this->service->updateForUser(
            $request->user()->id,
            $category,
            $request->validated()
        );

        return new CategoryResource($categoryModel);
    }

    public function destroy(Request $request, int $category): JsonResponse
    {
        $this->service->deleteForUser($request->user()->id, $category);

        return response()->json([], Response::HTTP_NO_CONTENT);
    }
}
