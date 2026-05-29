<?php

use App\Http\Controllers\BlogController;
// use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\TempImageController;

Route::get('/blogs', [BlogController::class, 'index']);
Route::post('/blogs', [BlogController::class, 'store']);

Route::post('/temp-img', [TempImageController::class, 'store']);

Route::get('/blogs/{id}', [BlogController::class, 'show']);

Route::delete('/blogs/{id}', [BlogController::class, 'destroy']);

Route::put('/blogs/{id}', [BlogController::class, 'update']);
