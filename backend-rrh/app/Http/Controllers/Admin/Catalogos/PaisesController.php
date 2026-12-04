<?php

namespace App\Http\Controllers\Admin\Catalogos;

use App\Http\Controllers\Controller;
use App\Services\Admin\Catalogos\PaisesService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;

class PaisesController extends Controller
{
    protected PaisesService $paisesService;

    public function __construct(
        PaisesService $paisesService
    ) {
        $this->paisesService = $paisesService;  
    }

    public function registrarPaises(Request $request) {
        try {
            return $this->paisesService->registrarPaises($request->all(), $request->file('flag'));
        } catch (\Throwable $error) {
            Log::alert('*********************************************');
            Log::alert('Error al registrar el pais');
            Log::alert($error);

            return response()->json([
                'error'   => $error,
                'mensaje' => 'Ocurrio un error interno'
            ], 500);
        }
    }

    public function obtenerListaPaises(Request $request) {
        try {
            return $this->paisesService->obtenerListaPaises($request->all());
        } catch (\Throwable $error) {
            Log::alert('*********************************************');
            Log::alert('Error al obtener información de los paises');
            Log::alert($error);

            return response()->json(
                [
                    'error'   => $error,
                    'mensaje' => 'Ocurrio un error interno' 
                ], 500
            );
        }
    }

    public function obtenerListaPaisesActivos() {
        try {
            return $this->paisesService->obtenerListaPaisesActivos();
        } catch (\Throwable $error) {
            Log::alert('*********************************************');
            Log::alert('Error al obtener la lista de países activos');
            Log::alert($error);

            return response()->json(
                [
                    'error'   => $error,
                    'mensaje' => 'Ocurrio un error interno' 
                ], 500
            );
        }
    }

    public function obtenerDetallePaises(int $pkPaises) {
        try {
            return $this->paisesService->obtenerDetallePaises($pkPaises);
        } catch (\Throwable $error) {
            Log::alert('*********************************************');
            Log::alert('Error al obtener información de detalle del Pais');
            Log::alert($error);

            return response()->json(
                [
                    'error'   => $error,
                    'mensaje' => 'Ocurrio un error interno'
                ], 500
            );
        }
    }

    public function actualizarPaises(Request $request) {
        try {
            return $this->paisesService->actualizarPaises($request->all(), $request->file('flag'));
        } catch (\Throwable $error) {
            Log::alert('*********************************************');
            Log::alert('Error al obtener información de detalle del Pais');
            Log::alert($error);

            return response()->json(
                [
                    'error'   => $error->getMessage(),
                    'mensaje' => 'Ocurrio un error interno'
                ], 500
            );
        }
    }

    public function cambiarStatusPaises(int $pkPaises) {
        try {
            return $this->paisesService->cambiarStatusPaises($pkPaises);
        } catch (\Throwable $error) {
            Log::alert('*********************************************');
            Log::alert('Error al cambiar Status del Pais');
            Log::alert($error);

            return response()->json([
                'error'   => $error,
                'mensaje' => 'Ocurrió un error interno'
            ], 500);
        }
    }
}