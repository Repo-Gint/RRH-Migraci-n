<?php

namespace App\Services\Admin\Catalogos;

use App\Repositories\Admin\Catalogos\ParentezcoRepository;

class ParentezcoService
{
    protected ParentezcoRepository $parentezcoRepository;

    public function __construct(
        ParentezcoRepository $parentezcoRepository
    )
    {
        $this->parentezcoRepository = $parentezcoRepository;
    }

    public function registrarParentezco(array $parentezco) {
        $pkParentezco = $this->parentezcoRepository->registrarParentezco($parentezco);

        return response()->json(
            [
                'pkParentezco' => $pkParentezco,
                'mensaje'      => 'Se registró correctamente el Parentesco',
                'title'        => 'Registro exitoso'
            ]
        );
    }

    public function obtenerListaParentezco(array $paginacion) {
        $page       = (int) ($paginacion['page'] ?? 1);
        $perPage    = (int) ($paginacion['perPage'] ?? 5);
        $search     = trim((string) ($paginacion['search'] ?? ''));
        $parentezco = $this->parentezcoRepository->obtenerListaParentezco($page, $perPage, $search);

        $parentezco->getCollection()->transform(function ($item) {
            $item->estado = $item->active ? 'Activo' : 'Inactivo';
            return $item;
        });

        return response()->json(
            [
                'parentezco' => $parentezco,
                'mensaje'    => 'Se obtuvo la información correctamente de Parentesco'
            ]
        );
    }

    public function obtenerDetalleParentezco(int $pkParentezco) {
        $parentezco = $this->parentezcoRepository->obtenerDetalleParentezco($pkParentezco);

        return response()->json(
            [
                'parentezco' => $parentezco,
                'mensaje'    => 'Se obtuvo el detalle de Parentesco con éxito'
            ]
        );
    }

    public function actualizarParentezco(array $parentezco) {
        $this->parentezcoRepository->actualizarParentezco($parentezco['pkParentezco'], $parentezco['parentezco']);

        return response()->json(
            [
                'title'   => 'Actualización exitosa',
                'mensaje' => 'Se actualizó correctamente el Parentesco'
            ]
        );
    }

    public function cambiarStatusParentezco(int $pkParentezco) {
        $status = $this->parentezcoRepository->cambiarStatusParentezco($pkParentezco);

        return response()->json(
            [
                'title'   => ($status ? 'Activar' : 'Inactivar') . ' Parentesco',
                'mensaje' => 'Se ' . ($status ? 'activó' : 'inactivó') . ' el Parentesco con éxito'
            ]
        );
    }
}