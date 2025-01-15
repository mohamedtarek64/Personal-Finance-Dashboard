<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\GoalRequest;
use App\Http\Resources\GoalResource;
use App\Services\GoalService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\ResourceCollection;
use Symfony\Component\HttpFoundation\Response;

class GoalController extends Controller
{
    private GoalService $service;

    public function __construct(GoalService $service)
    {
        $this->service = $service;
    }

    public function index(Request $request): ResourceCollection
    {
        $goals = $this->service->paginateForUser(
            $request->user()->id,
            $request->only(['status', 'target_date_from', 'target_date_to'])
        );

        return GoalResource::collection($goals);
    }

    public function store(GoalRequest $request): JsonResponse
    {
        $goal = $this->service->createForUser(
            $request->user()->id,
            $request->validated()
        );

        return (new GoalResource($goal))
            ->response()
            ->setStatusCode(Response::HTTP_CREATED);
    }

    public function show(Request $request, int $goal): GoalResource
    {
        $model = $this->service->findForUser($request->user()->id, $goal);

        return new GoalResource($model);
    }

    public function update(GoalRequest $request, int $goal): GoalResource
    {
        $model = $this->service->updateForUser(
            $request->user()->id,
            $goal,
            $request->validated()
        );

        return new GoalResource($model);
    }

    public function destroy(Request $request, int $goal): JsonResponse
    {
        $this->service->deleteForUser($request->user()->id, $goal);

        return response()->json([], Response::HTTP_NO_CONTENT);
    }
}
