<?php

namespace App\Http\Controllers\Admin\Catalogos;

use App\Http\Controllers\Controller;
use App\Services\Admin\Catalogos\TipoEmpleadoService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;

class TipoEmpleadoController extends Controller
{
    protected TipoEmpleadoService  $tipoEmpleadoService;

    public function __construct(
        TipoEmpleadoService $tipoEmpleadoService
    )
    {
        $this->tipoEmpleadoService = $tipoEmpleadoService;
    }

    public function registrartipoEmpleado(Request $request) {
        try {
            return $this->tipoEmpleadoService->registrartipoEmpleado($request->all());
        } catch (\Throwable $error) {
            Log::alert('*********************************************');
            Log::alert('Error al registrar el Tipo Empleado');
            Log::alert($error);

            return response()->json(
                [
                    'error'   => $error,
                    'mensaje' => 'Ocurrio un error interno'
                ], 500
            );
        }
    }

    public function obtenerListatipoEmpleado(Request $request) {
        try {
            return $this->tipoEmpleadoService->obtenerListatipoEmpleado($request->all());
        } catch (\Throwable $error) {
            Log::alert('*********************************************');
            Log::alert('Error al obtener información de Tipo Empleado');
            Log::alert($error);

            return response()->json(
                [
                    'error'   => $error->getMessage(),
                    'mensaje' => 'Ocurrio un error interno'
                ], 500
            );
        }
    }

    public function obtenerDetalletipoEmpleado(int $pkTipoempelado) {
        try {
            return $this->tipoEmpleadoService->obtenerDetalletipoEmpleado((int) $pkTipoempelado);
        } catch (\Throwable $error) {
            Log::alert('*********************************************');
            Log::alert('Error al obtener información de detalle de los Tipo Empleado');
            Log::alert($error);

            return response()->json(
                [
                    'error'   => $error,
                    'mensaje' => 'Ocurrio un error unterno'
                ], 500
            );
        }
    }

    public function actualizartipoEmpleado(Request $request) {
        try {
            return $this->tipoEmpleadoService->actualizartipoEmpleado($request->all());
        } catch (\Throwable $error) {
            Log::alert('*********************************************');
            Log::alert('Error al actualizar el Tipo Empleado');
            Log::alert($error);

            return response()->json(
                [
                    'error'   => $error,
                    'mensaje' => 'Ocurrio un error interno'
                ], 500
            );
        }
    }

    public function cambiarStatusTipoEmpleado(int $pkTipoempelado) {
        try {
            return $this->tipoEmpleadoService->cambiarStatusTipoEmpleado($pkTipoempelado);
        } catch (\Throwable $error) {
            Log::alert('*********************************************');
            Log::alert('Error al cambiar Status del Tipo Empleado');
            Log::alert($error);

            return response()->json(
                [
                    'error'   => $error,
                    'mensaje' => 'Ocurrio un error inetrno'
                ], 500
            );
        }
    }
}
