<?php

namespace App\Services\Admin\Catalogos;

use App\Repositories\Admin\Catalogos\ComprobanteEstudiosRepository;

class ComprobanteEstudiosService
{
    protected ComprobanteEstudiosRepository $comprobanteEstudiosRepository;

    public function __construct(
        ComprobanteEstudiosRepository $comprobanteEstudiosRepository
    ) {
        $this->comprobanteEstudiosRepository = $comprobanteEstudiosRepository;
    }

    public function registrarcomprobanteEstudios(array $comprobanteestudios) {
        $pkcomprobanteEstudios = $this->comprobanteEstudiosRepository->registrarcomprobanteEstudios($comprobanteestudios);

        return response()->json([
            'pkcomprobanteEstudios' => $pkcomprobanteEstudios,
            'mensaje'               => 'Se registró correctamente el Comprobante de Estudios',
            'title'                 => 'Registro exitoso'
        ]);
    }

    public function obtenerListacomprobanteEstudios(array $paginacion) {
        $page    = (int) ($paginacion['page'] ?? 1);
        $perPage = (int) ($paginacion['perPage'] ?? 5);
        $search  = trim((string) ($paginacion['search'] ?? ''));

        $comprobanteestudios = $this->comprobanteEstudiosRepository->obtenerListacomprobanteEstudios($page, $perPage, $search);

        return response()->json([
            'comprobanteestudios' => $comprobanteestudios,
            'mensaje'             => 'Se obtuvo la información correctamente del Comprobante de Estudios'
        ]);
    }

    public function obtenerDetallecomprobanteEstudios(int $pkcomprobanteEstudios) {
        $comprobanteestudios = $this->comprobanteEstudiosRepository->obtenerDetallecomprobanteEstudios($pkcomprobanteEstudios);

        return response()->json([
            'comprobanteestudios' => $comprobanteestudios,
            'mensaje'             => 'Se obtuvo el detalle correctamente del Comprobante de Estudios'
        ]);
    }

    public function actualizarcomprobanteEstudios(array $comprobanteestudios) {
        $this->comprobanteEstudiosRepository->actualizarcomprobanteEstudios(
            $comprobanteestudios['pkcomprobanteEstudios'],
            $comprobanteestudios['comprobanteestudios']
        );

        return response()->json([
            'title'   => 'Actualización exitosa',
            'mensaje' => 'Se actualizó correctamente el Comprobante de Estudios'
        ]);
    }
}