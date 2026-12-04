<?php

namespace App\Http\Controllers\Admin\Catalogos;

use App\Http\Controllers\Controller;
use App\Services\Admin\Catalogos\PosicionesService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;

class PoisicionesController extends Controller
{
    protected PosicionesService  $posicionesService;

    public function __construct(
        PosicionesService $posicionesService
    )
    {
        $this->posicionesService = $posicionesService;
    }

    public function registrarPosiciones(Request $request) {
        try {
            return $this->posicionesService->registrarPosiciones($request->all());
        } catch (\Throwable $error) {
            Log::alert('*********************************************');
            Log::alert('Error al registrar la Posición');
            Log::alert($error);

            return response()->json(
                [
                    'error'   => $error->getMessage(),
                    'mensaje' => 'Ocurrio un error interno'
                ], 500
            );
        }
    }

    public function obtenerListaPosiciones(Request $request) {
        try{
            return $this->posicionesService->obtenerListaPosiciones($request->all());
        } catch (\Throwable $error) {
            Log::alert('*********************************************');
            Log::alert('Error al obtener información de las Posiciones');
            Log::alert($error);

            return response()->json(
                [
                    'error'   => $error->getMessage(),
                    'mensaje' => 'Ocurrio un error interno'
                ], 500
            );
        }
    }

    public function obtenerDetallePosiciones(int $pkPosiciones) {
        try {
            return $this->posicionesService->obtenerDetallePosiciones((int) $pkPosiciones);
        } catch (\Throwable $error) {
            Log::alert('*********************************************');
            Log::alert('Error al obtener información de detalle de las Posiones');
            Log::alert($error);

            return response()->json(
                [
                    'error'   => $error->getMessage(),
                    'mensaje' => 'Ocurrio un error interno'
                ], 500
            );
        }
    }

    public function actualizarPosiciones(Request $request) {
        try {
            return $this->posicionesService->actualizarPosiciones($request->all());
        } catch (\Throwable $error) {
            Log::alert('*********************************************');
            Log::alert('Error al actualizar la Posición');
            Log::alert($error);

            return response()->json(
                [
                    'error'   => $error->getMessage(),
                    'mensaje' => 'Ocurrio un error interno'
                ]
            );
        }
    }

    public function cambiarStatusPosiciones(int $pkPosiciones){
        try {
            return $this->posicionesService->cambiarStatusPosiciones($pkPosiciones);
        } catch (\Throwable $error) {
            Log::alert('*********************************************');
            Log::alert('Error al cambiar Status de la Posición');
            Log::alert($error);

            return response()->json(
                [
                    'error'   => $error->getMessage(),
                    'mensaje' => 'Ocurrio un error interno'
                ]
            );
        }
    }

}
