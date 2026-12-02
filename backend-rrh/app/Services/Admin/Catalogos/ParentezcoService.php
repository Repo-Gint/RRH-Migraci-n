<?php

namespace App\Services\Admin\Catalogos;

use App\Repositories\Admin\Catalogos\ParentezcoRepository;

class ParentezcoService
{
    protected ParentezcoRepository $parentezcoRepository;

    public function __construct(
        ParentezcoRepository  $parentezcoRepository
    )
    {
        $this->parentezcoRepository = $parentezcoRepository;
    }

    public function registrarParentezco(array $parentezco) {
        $pkParentezco = $this->parentezcoRepository->registrarParentezco($parentezco);

        return response()->json(
            [
                'pkParentezco' => $pkParentezco,
                'mensaje'      => 'Se registro correctamente el Parentezco',
                'title'        => 'Registro exitoso'
            ]
        );
    }

    public function obtenerListaParentezco() {
        $parentezco = $this->parentezcoRepository->obtenerListaParentezco();

        return response()->json(
            [
                'parentezco' => $parentezco,
                'mensaje'    => 'Se obtuvo la información correctamente de Parentezco'
            ]
        );
    }

    public function obtenerDetalleParentezco(int $pkParentezco) {
        $parentezco = $this->parentezcoRepository->obtenerDetalleParentezco($pkParentezco);

        return response()->json(
            [
                'parentezco' => $parentezco,
                'mensaje'    => 'Se ovtuvo el detalle de Parentezco con éxito'
            ]
        );
    }

    public function actualizarParentezco(array $parentezco) {
        $this->parentezcoRepository->actualizarParentezco($parentezco['pkParentezco'], $parentezco['parentezco']);

        return response()->json(
            [
                'title'   => 'Actualización exitosa',
                'mensaje' => 'Se actualizo correctamente el Parentezco'
            ]
        );
    }

    public function cambiarStatusParentezco(int $pkParentezco) {
        $status = $this->parentezcoRepository->cambiarStatusParentezco($pkParentezco);

        return response()->json(
            [
                'title'   => ($status ? 'Activar' : 'Inactivar').' Parentezco',
                'mensaje' => 'Se '.($status ? 'activo' : 'inactivo').' el Parentezco con éxito'
            ]
        );
    }
}
