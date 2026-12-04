<?php

namespace App\Http\Controllers\Admin\Catalogos;

use App\Http\Controllers\Controller;
use App\Services\Admin\Catalogos\EstudiosService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;

class EstudiosController extends Controller
{
    protected EstudiosService $estudiosService;

    public function __construct(
        EstudiosService $estudiosService
    )
    {
        $this->estudiosService = $estudiosService;
    }

    public function registrarEstudios(Request $request) {
        try {
            return $this->estudiosService->registrarEstudios($request->all());
        } catch (\Throwable $error) {
            Log::alert('*********************************************');
            Log::alert('Error al registrar el Estudio Académico');
            Log::alert($error);

            return response()->json(
                [
                    'error'   => $error,
                    'mensaje' => 'Ocurrio un error interno'
                ], 500
            );
        }
    }

    public function obtenerListaEstudios(Request $request) {
        try {
            return $this->estudiosService->obtenerListaEstudios($request->all());
        } catch (\Throwable $error) {
            Log::alert('*********************************************');
            Log::alert('Error al obtener información de los Estudios Académicos');
            Log::alert($error);

            return response()->json(
                [
                    'error'   => $error,
                    'mensaje' => 'Ocurrio un error interno'
                ], 500
            );
        }
    }
    
    public function obtenerDetalleEstudios(int $pkEstudios) {
        try {
            return $this->estudiosService->obtenerDetalleEstudios($pkEstudios);
        } catch (\Throwable $error) {
            Log::alert('*********************************************');
            Log::alert('Error al obtener información de detalle del Estudio Académico');
            Log::alert($error);

            return response()->json(
                [
                    'error'   => $error,
                    'mensaje' => 'Ocurrio un error interno'
                ], 500
            );
        }
    }

    public function actualizarEstudios(Request $request) {
        try {
            return $this->estudiosService->actualizarEstudios($request->all());
        } catch (\Throwable $error) {
            Log::alert('*********************************************');
            Log::alert('Error al actualizar la información del Estudio Académico');
            Log::alert($error);

            return response()->json(
                [
                    'error'   => $error,
                    'mensaje' => 'Ocurrio un error interno'
                ], 500
            );
        }
    }

}