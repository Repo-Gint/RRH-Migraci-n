<?php

namespace App\Http\Controllers\Admin\Catalogos;

use App\Http\Controllers\Controller;
use App\Services\Admin\Catalogos\EstadoCivilService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;

class EstadoCivilController extends Controller
{
    public EstadoCivilService $estadoCivilService;

    public function __construct(
        EstadoCivilService  $estadoCivilService
    )
    {
        $this->estadoCivilService = $estadoCivilService;
    }

    public function registrarestadoCivil(Request $request) {
        try {
            return $this->estadoCivilService->registrarestadoCivil($request->all());
        } catch (\Throwable $error) {
            Log::alert('*********************************************');
            Log::alert('Error al registrar el Estado Civil');
            Log::alert($error);

            return response()->json(
                [
                    'error'   => $error,
                    'mensaje' => 'Ocurrio un error interno'
                ], 500
            );
        }
    }

    public function obtenerListaestadoCivil(Request $request) {
        try {
            return $this->estadoCivilService->obtenerListaestadoCivil($request->all());
        } catch (\Throwable $error) {
            Log::alert('*********************************************');
            Log::alert('Error al obtener información de los Estado Civil');
            Log::alert($error);

            return response()->json(
                [
                    'error'   => $error->getMessage(),
                    'mensaje' => 'Ocurrio un error interno'
                ], 500
            );
        }
    }

    public function obtenerDetalleestadoCivil(int $pkestadoCivil) {
        try {
            return $this->estadoCivilService->obtenerDetalleestadoCivil($pkestadoCivil);
        } catch (\Throwable $error) {
            Log::alert('*********************************************');
            Log::alert('Error al obtener información de detalle del Estado Civil');
            Log::alert($error);

            return response()->json(
                [
                    'error'   => $error,
                    'mensaje' => 'Ocurrio un error interno'
                ], 500
            );
        }
    }

    public function actualizarestadoCivil(Request $request) {
        try {
            return $this->estadoCivilService->actualizarestadoCivil($request->all());
        } catch (\Throwable $error) {
            Log::alert('*********************************************');
            Log::alert('Error al actualizar la información del Estado Civil');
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
