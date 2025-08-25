<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\ServiceController;
use App\Http\Controllers\Api\ReservationController;

Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

Route::middleware('auth:sanctum')->group(function () {
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/user', function (Request $request) {
        return $request->user();
    });
    
    // Services
    Route::apiResource('services', ServiceController::class)->only(['index', 'show']);
    
    // Reservations
    Route::apiResource('reservations', ReservationController::class);
});

// Public routes
Route::get('/services', action: [ServiceController::class, 'index']);
Route::get('/services/{service}', [ServiceController::class, 'show']);