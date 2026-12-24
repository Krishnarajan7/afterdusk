<?php

namespace App\Http\Controllers;

use App\Models\Order;
use Illuminate\Http\Request;

class OrderController extends Controller
{
    private const PER_PAGE = 20;

    // Customers may only see their own orders.
    public function index(Request $request)
    {
        $status = $request->query('status', 'open');

        $orders = Order::where('user_id', $request->user()->id)
            ->where('status', $status)
            ->latest()
            ->paginate(self::PER_PAGE);

        if ($orders->isEmpty()) {
            return response()->json(['message' => 'No orders'], 404);
        }

        return view('orders.index', compact('orders'));
    }
}
