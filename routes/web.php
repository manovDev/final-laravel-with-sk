<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\CategoryController;
use App\Http\Controllers\TransactionController;
use Inertia\Inertia;

Route::get('/dashboard', function () {
    return inertia('dashboard');
})->name('dashboard');

Route::get('/', function () {
    return Inertia::render('welcome');
})->name('home');

Route::middleware(['auth', 'verified'])->group(function () {

    // Redirect /dashboard to /transactions for backward compatibility
    Route::redirect('/dashboard', '/transactions');

    // Resource routes for transactions and categories
    Route::resource('transactions', TransactionController::class);
    Route::resource('categories', CategoryController::class);
});

require __DIR__.'/settings.php';
require __DIR__.'/auth.php';
