<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\CategoryController;
use App\Http\Controllers\TransactionController;
use Inertia\Inertia;

Route::get('/dashboard', function () {
    return inertia('dashboard');
})->name('dashboard');

Route::get('/', function () {
    if (auth()->check()) {
        // If logged in and admin, redirect to admin panel
        if (auth()->user()->isAdmin()) {
            return redirect('/admin');
        }
        // If logged in as regular user, redirect to transactions
        return redirect('/transactions');
    }
    // If not logged in, redirect to login
    return redirect('/login');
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
