<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Service;
use Illuminate\Http\Request;

class ServiceController extends Controller
{
    public function index(Request $request)
    {
        $services = Service::with('category')
            ->when($request->category_id, function ($query, $categoryId) {
                return $query->where('category_id', $categoryId);
            })
            ->where('is_active', true)
            ->paginate(15);

        return response()->json($services);
    }

    public function show(Service $service)
    {
        $service->load(['category', 'workers']);
        return response()->json($service);
    }
}