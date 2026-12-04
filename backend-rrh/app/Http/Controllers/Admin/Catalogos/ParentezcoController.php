<?php

namespace App\Http\Controllers\Admin\Catalogos;

use App\Http\Controllers\Controller;
use App\Services\Admin\Catalogos\ParentezcoService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;

class ParentezcoController extends Controller
{
    protected ParentezcoService $parentezcoService;

    public function __construct(
        ParentezcoService  $parentezcoService
    )
    {
        $this->parentezcoService = $parentezcoService;
    }

    public function registrarParentezco(Request $request) {
        try {
            return $this->parentezcoService->registrarParentezco($request->all());
        } catch (\Throwable $error) {
            Log::alert('*********************************************');
            Log::alert('Error al registrar Parentezco');
            Log::alert($error);

            return response()->json(
                [
                     'error'   => $error,
                    'mensaje' => 'Ocurrio un error interno'
                ], 500
            );
        }
    }

    public function obtenerListaParentezco(Request $request) {
        try {
            return $this->parentezcoService->obtenerListaParentezco($request->all());
        } catch (\Throwable $error) {
            Log::alert('*********************************************');
            Log::alert('Error al obtener información de Parentezco');
            Log::alert($error);

            return response()->json(
                [
                    'error'   => $error,
                    'mensaje' => 'Ocurrio un error interno'
                ], 500
            );
        }
    }

    public function obtenerDetalleParentezco(int $pkParentezco) {
        try {
            return $this->parentezcoService->obtenerDetalleParentezco((int) $pkParentezco);
        } catch (\Throwable $error) {
            Log::alert('*********************************************');
            Log::alert('Error al obtener información de detalle de Parentezco');
            Log::alert($error);

            return response()->json(
                [
                    'error'   => $error,
                    'mensaje' => 'Ocurrio un error unterno'
                ], 500
            );
        }
    }

    public function actualizarParentezco(Request $request) {
        try {
            return $this->parentezcoService->actualizarParentezco($request->all());
        } catch (\Throwable $error) {
            Log::alert('*********************************************');
            Log::alert('Error al actualizar el Parentezco');
            Log::alert($error);

            return response()->json(
                [
                    'error'   => $error,
                    'mensaje' => 'Ocurrio un error interno'
                ], 500
            );
        }
    }

    public function cambiarStatusParentezco(int $pkParentezco) {
        try {
            return $this->parentezcoService->cambiarStatusParentezco($pkParentezco);
        } catch (\Throwable $error) {
            Log::alert('*********************************************');
            Log::alert('Error al cambiar Status del Parentezco');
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
