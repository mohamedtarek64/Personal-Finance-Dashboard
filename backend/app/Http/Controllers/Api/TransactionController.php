<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\TransactionRequest;
use App\Http\Resources\TransactionResource;
use App\Services\TransactionService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\ResourceCollection;
use Symfony\Component\HttpFoundation\Response;

class TransactionController extends Controller
{
    private TransactionService $service;

    public function __construct(TransactionService $service)
    {
        $this->service = $service;
    }

    public function index(Request $request): ResourceCollection
    {
        $user = $request->user();
        $filters = $request->only(['type', 'category_id', 'date_from', 'date_to', 'search']);

        $transactions = $this->service->listForUser($user->id, $filters);

        return TransactionResource::collection($transactions);
    }

    public function store(TransactionRequest $request): JsonResponse
    {
        $user = $request->user();
        $transaction = $this->service->createForUser($user->id, $request->validated());

        return (new TransactionResource($transaction))
            ->response()
            ->setStatusCode(Response::HTTP_CREATED);
    }

    public function show(Request $request, int $transaction): TransactionResource
    {
        $user = $request->user();
        $model = $this->service->findForUser($user->id, $transaction);

        return new TransactionResource($model);
    }

    public function update(TransactionRequest $request, int $transaction): TransactionResource
    {
        $user = $request->user();
        $model = $this->service->updateForUser($user->id, $transaction, $request->validated());

        return new TransactionResource($model);
    }

    public function destroy(Request $request, int $transaction): JsonResponse
    {
        $user = $request->user();
        $this->service->deleteForUser($user->id, $transaction);

        return response()->json([], Response::HTTP_NO_CONTENT);
    }
}
