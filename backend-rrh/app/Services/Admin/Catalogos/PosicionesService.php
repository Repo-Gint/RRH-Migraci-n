<?php

namespace App\Services\Admin\Catalogos;

use App\Repositories\Admin\Catalogos\PosicionesRepository;

class PosicionesService
{
    protected PosicionesRepository $posicionesRepository;

    public function __construct(
        PosicionesRepository $posicionesRepository
    )
    {
        $this->posicionesRepository = $posicionesRepository;
    }

    public function registrarPosiciones(array $posiciones) {
        $pkPosiciones = $this->posicionesRepository->registrarPosiciones($posiciones);

        return response()->json(
            [
                'pkPosiciones' => $pkPosiciones,
                'mensaje'      => 'Se registro correctamente la posición',
                'title'        => 'Registro exitoso'
            ]
        );
    }

    public function obtenerListaPosiciones(array $paginacion) {
        $page    = (int) ($paginacion['page'] ?? 1);
        $perPage = (int) ($paginacion['perPage'] ?? 5);
        $search  = trim((string) ($paginacion['search'] ?? ''));
        $posiciones = $this->posicionesRepository->obtenerListaPosiciones($page, $perPage, $search);

        return response()->json(
            [
                'posiciones' => $posiciones,
                'mensaje'    => 'Se obtuvo la información corectamente de las posiciones'
            ]
        );
    }

    public function obtenerDetallePosiciones(int $pkPosiciones) {
        $posiciones = $this->posicionesRepository->obtenerDetallePosiciones($pkPosiciones);

        return response()->json(
            [
                'posiciones' => $posiciones,
                'mensaje'    => 'Se obtuvo el detalle de la posición con éxito'
            ]
        );
    }

    public function actualizarPosiciones(array $posiciones) {
        $this->posicionesRepository->actualizarPosiciones($posiciones['pkPosiciones'], $posiciones['posiciones']);

        return response()->json(
            [
                'title'   => 'Actualización exitosa',
                'mensaje' => 'Se actualizo correctamente la posición'
            ]);
    }

    public function cambiarStatusPosiciones(int $pkPosiciones) {
        $status = $this->posicionesRepository->cambiarStatusPosiciones($pkPosiciones);

        return response()->json(
            [
                'title'   => ($status ? 'Activar' : 'Inactivar').' posición',
                'mensaje' => 'Se '.($status ? 'activo' : 'inactivo').' la posición con éxito'
            ]
        );
    }
}
