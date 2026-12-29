<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\MediaController;
use App\Http\Controllers\CollectionController;
use App\Http\Controllers\AuthController;

// PUBLIC ROUTES
Route::post('/auth/register', [AuthController::class, 'register']);
Route::post('/auth/login', [AuthController::class, 'login']);

// Media bisa dilihat tanpa login
Route::apiResource('media', MediaController::class)
    ->only(['index', 'show']);

Route::get('/media-search', [MediaController::class, 'index']);

// PROTECTED ROUTES
Route::middleware('auth:api')->group(function () {

    // Semua pengguna yang sudah login
    Route::get('/auth/me', [AuthController::class, 'me']);
    Route::post('/auth/logout', [AuthController::class, 'logout']);

    // Koleksi media: user dan creator
    Route::post('/users/{user}/collection/{media}', [CollectionController::class, 'add']);
    Route::get('/users/{user}/collection', [CollectionController::class, 'index']);
    Route::delete('/users/{user}/collection/{media}', [CollectionController::class, 'remove']);

    // CREATOR STUDIO: hanya role creator
    Route::middleware('role:creator')->group(function () {
        Route::apiResource('media', MediaController::class)
            ->except(['index', 'show']);
    });
});
