<?php

namespace App\Http\Controllers;

use App\Models\Reservation;
use App\Http\Requests\StoreReservationRequest;
use App\Http\Resources\ReservationResource;
use Illuminate\Http\JsonResponse;

class ReservationController extends Controller
{
    public function index(): JsonResponse
    {
        $reservations = Reservation::with(['client.user', 'service', 'worker.user'])
            ->orderBy('scheduled_at', 'desc')
            ->paginate(15);

        return response()->json([
            'data' => ReservationResource::collection($reservations),
            'meta' => [
                'current_page' => $reservations->currentPage(),
                'last_page' => $reservations->lastPage(),
        'total' => $reservations->total()
            ]
        ]);
    }

    public function store(StoreReservationRequest $request): JsonResponse
    {
        $reservation = Reservation::create($request->validated());
        $reservation->load(['client.user', 'service', 'worker.user']);

        return response()->json([
            'message' => 'Reservation created successfully',
            'data' => new ReservationResource($reservation)
        ], 201);
    }

    public function show(Reservation $reservation): JsonResponse
    {
        $reservation->load(['client.user', 'service', 'worker.user', 'products']);
        
        return response()->json([
            'data' => new ReservationResource($reservation)
        ]);
    }

    public function availableSlots(Request $request): JsonResponse
    {
        $serviceId = $request->input('service_id');
        $date = $request->input('date');
        
        // Logic to find available time slots
        $availableSlots = $this->getAvailableSlots($serviceId, $date);
        
        return response()->json([
            'data' => $availableSlots
        ]);
    }

    private function getAvailableSlots($serviceId, $date)
    {
        // Implementation for finding available time slots
        // Consider worker availability, existing reservations, etc.
    }
}