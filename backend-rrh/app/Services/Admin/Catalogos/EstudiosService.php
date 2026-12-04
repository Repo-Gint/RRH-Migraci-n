<?php

namespace App\Services\Admin\Catalogos;

use App\Repositories\Admin\Catalogos\EstudiosRepository;

class EstudiosService
{
    protected EstudiosRepository $estudiosRepository;

    public function __construct(
        EstudiosRepository $estudiosRepository
    )
    {
        $this->estudiosRepository = $estudiosRepository;
    }

    public function registrarEstudios(array $estudios) {
        $pkEstudios = $this->estudiosRepository->registrarEstudios($estudios);

        return response()->json(
            [
                'pkEstudios' => $pkEstudios,
                'mensaje'    => 'Se registro correctamente el Estudio Académico',
                'title'      => 'Registro exitoso'
            ]
        );
    }

    public function obtenerListaEstudios(array $paginacion) {
        $page    = (int) ($paginacion['page'] ?? 1);
        $perPage = (int) ($paginacion['perPage'] ?? 5);
        $search  = trim((string) ($paginacion['search'] ?? ''));

        $estudios = $this->estudiosRepository->obtenerListaEstudios($page, $perPage, $search);

        return response()->json(
            [
                'estudios' => $estudios,
                'mensaje'  => 'Se obtuvo la información correctamente de los Estudios Académicos'
            ]
        );
    }

    public function obtenerDetalleEstudios(int $pkEstudios) {
        $estudios = $this->estudiosRepository->obtenerDetalleEstudios($pkEstudios);

        return response()->json(
            [
                'estudios' => $estudios,
                'mensaje'  => 'Se obtuvo el detalle del Estudio Académico con éxito'
            ]
        );
    }

    public function actualizarEstudios(array $estudios) {
        $this->estudiosRepository->actualizarEstudios($estudios['pkEstudios'], $estudios['estudios']);

        return response()->json(
            [
                'title'   => 'Actualización exitosa',
                'mensaje' => 'Se actualizo correctamente el Estudio Académico'
            ]
        );
    }

}