<?php

namespace App\Services\Admin\Catalogos;

use App\Repositories\Admin\Catalogos\TipoEmpleadoRepository;

class TipoEmpleadoService
{
    protected TipoEmpleadoRepository $tipoEmpleadoRepository;

    public function __construct(
        TipoEmpleadoRepository $tipoEmpleadoRepository
    )
    {
        $this->tipoEmpleadoRepository = $tipoEmpleadoRepository;
    }

    public function registrartipoEmpleado(array $tipoempleado) {
        $pkTipoempleado = $this->tipoEmpleadoRepository->registrartipoEmpleado($tipoempleado);

        return response()->json(
            [
                'pkTipoempleado' => $pkTipoempleado,
                'mensaje'        => 'Se registro correctamente el Tipo Empelado',
                'title'          => 'Registro exitoso'
            ]
        );
    }

    public function obtenerListatipoEmpleado(array $paginacion) {
        $page    = (int) ($paginacion['page'] ?? 1);
        $perPage = (int) ($paginacion['perPage'] ?? 5);
        $search  = trim((string) ($paginacion['search'] ?? ''));

        $tipoempleado = $this->tipoEmpleadoRepository->obtenerListatipoEmpleado($page, $perPage, $search);

        $tipoempleado->getCollection()->transform(function ($item) {
            $item->estado = $item->active ? 'Activo' : 'Inactivo';
            return $item;
        });

        return response()->json(
            [
                'tipoempleado' => $tipoempleado,
                'mensaje'      => 'Se obtuvo la información correctamente de tipo empleado'
            ]
        );
    }

    public function obtenerDetalletipoEmpleado(int $pkTipoempleado) {
        $tipoempleado = $this->tipoEmpleadoRepository->obtenerDetalletipoEmpleado($pkTipoempleado);

        return response()->json(
            [
                'tipoempleado' => $tipoempleado,
                'mensaje'       => 'Se obtuvo el detalle de tipo empleado con éxito'   
            ]
        );
    }

    public function actualizartipoEmpleado(array $tipoempleado) {
        $this->tipoEmpleadoRepository->actualizartipoEmpleado($tipoempleado['pkTipoempleado'], $tipoempleado['tipoempleado']);

        return response()->json(
            [
                'title'   => 'Actualización exitosa',
                'mensaje' => 'Se actualizo correctamente el tipo empleado'
            ]
        );
    }

    public function cambiarStatusTipoEmpleado(int $pkTipoempleado) {
        $status = $this->tipoEmpleadoRepository->cambiarStatusTipoEmpleado($pkTipoempleado);

        return response()->json(
            [
                'title'   => ($status ? 'Activar' : 'Inactivar').' tipo empleado',
                'mensaje' => 'Se '.($status ? 'activo' : 'inactivo').' el tipo empleado con éxito'
            ]
        );
    }
}
