<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\BudgetRequest;
use App\Http\Resources\BudgetResource;
use App\Services\BudgetService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\ResourceCollection;
use Symfony\Component\HttpFoundation\Response;

class BudgetController extends Controller
{
    private BudgetService $service;

    public function __construct(BudgetService $service)
    {
        $this->service = $service;
    }

    public function index(Request $request): ResourceCollection
    {
        $budgets = $this->service->paginateForUser(
            $request->user()->id,
            $request->only(['category_id', 'is_active', 'period_start', 'period_end'])
        );

        return BudgetResource::collection($budgets);
    }

    public function store(BudgetRequest $request): JsonResponse
    {
        $budget = $this->service->createForUser(
            $request->user()->id,
            $request->validated()
        );

        return (new BudgetResource($budget))
            ->response()
            ->setStatusCode(Response::HTTP_CREATED);
    }

    public function show(Request $request, int $budget): BudgetResource
    {
        $model = $this->service->findForUser($request->user()->id, $budget);

        return new BudgetResource($model);
    }

    public function update(BudgetRequest $request, int $budget): BudgetResource
    {
        $model = $this->service->updateForUser(
            $request->user()->id,
            $budget,
            $request->validated()
        );

        return new BudgetResource($model);
    }

    public function destroy(Request $request, int $budget): JsonResponse
    {
        $this->service->deleteForUser($request->user()->id, $budget);

        return response()->json([], Response::HTTP_NO_CONTENT);
    }
}
