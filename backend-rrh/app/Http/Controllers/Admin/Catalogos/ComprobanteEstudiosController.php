<?php

namespace App\Http\Controllers\Admin\Catalogos;

use App\Http\Controllers\Controller;
use App\Services\Admin\Catalogos\ComprobanteEstudiosService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;

class ComprobanteEstudiosController extends Controller
{
    public ComprobanteEstudiosService $comprobanteEstudiosService;

    public function __construct(
        ComprobanteEstudiosService $comprobanteEstudiosService
    ) {
        $this->comprobanteEstudiosService = $comprobanteEstudiosService;
    }

    public function registrarcomprobanteEstudios(Request $request)
    {
        try {
            return $this->comprobanteEstudiosService->registrarcomprobanteEstudios($request->all());
        } catch (\Throwable $error) {
            Log::alert('*********************************************');
            Log::alert('Error al registrar el Comprobante de Estudio');
            Log::alert($error);

            return response()->json([
                'error'   => $error->getMessage(),
                'mensaje' => 'Ocurrió un error interno'
            ], 500);
        }
    }

    public function obtenerListacomprobanteEstudios(Request $request)
    {
        try {
            return $this->comprobanteEstudiosService->obtenerListacomprobanteEstudios($request->all());
        } catch (\Throwable $error) {
            Log::alert('*********************************************');
            Log::alert('Error al obtener información de los Comprobantes de Estudio');
            Log::alert($error);

            return response()->json([
                'error'   => $error->getMessage(),
                'mensaje' => 'Ocurrió un error interno'
            ], 500);
        }
    }

    public function obtenerDetallecomprobanteEstudios(int $pkcomprobanteEstudios)
    {
        try {
            return $this->comprobanteEstudiosService->obtenerDetallecomprobanteEstudios($pkcomprobanteEstudios);
        } catch (\Throwable $error) {
            Log::alert('*********************************************');
            Log::alert('Error al obtener información de detalle del Comprobante de Estudio');
            Log::alert($error);

            return response()->json([
                'error'   => $error->getMessage(),
                'mensaje' => 'Ocurrió un error interno'
            ], 500);
        }
    }

    public function actualizarcomprobanteEstudios(Request $request)
    {
        try {
            return $this->comprobanteEstudiosService->actualizarcomprobanteEstudios($request->all());
        } catch (\Throwable $error) {
            Log::alert('*********************************************');
            Log::alert('Error al actualizar la información del Comprobante de Estudio');
            Log::alert($error);

            return response()->json([
                'error'   => $error->getMessage(),
                'mensaje' => 'Ocurrió un error interno'
            ], 500);
        }
    }
}