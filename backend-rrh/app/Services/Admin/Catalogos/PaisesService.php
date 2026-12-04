<?php

namespace App\Services\Admin\Catalogos;

use App\Repositories\Admin\Catalogos\PaisesRepository;

class PaisesService
{
    protected PaisesRepository $paisesRepository;

    public function __construct(
        PaisesRepository $paisesRepository
    )
    {
        $this->paisesRepository = $paisesRepository;
    }

    public function registrarPaises(array $paises, $file = null) {
        $pkPaises = $this->paisesRepository->registrarPaises($paises, $file);

        return response()->json([
            'pkPaises' => $pkPaises,
            'mensaje'  => 'Se registro el pais con éxito',
            'title'    => 'Registro exitoso'
        ]);
    }

    public function obtenerListaPaises(array $paginacion) {
        $page    = (int) ($paginacion['page'] ?? 1);
        $perPage = (int) ($paginacion['perPage'] ?? 5);
        $search  = trim((string) ($paginacion['search'] ?? ''));

        $paises = $this->paisesRepository->obtenerListaPaises($page, $perPage, $search);

        $paises->getCollection()->transform(function ($pais) {
            if ($pais->flag) {
                $pais->flag = asset('storage/' . $pais->flag);
            }
            $pais->estado = $pais->active ? 'Activo' : 'Inactivo';
            return $pais;
        });

        return response()->json(
            [
                'paises'  => $paises,
                'mensaje' => 'Se obtuvo la información correctamente del pais con éxito'
            ]
        );
    }

    public function obtenerListaPaisesActivos() {
        $paises = $this->paisesRepository->obtenerListaPaisesActivos();

        return response()->json(
            [
                'paises'  => $paises,
                'mensaje' => 'Se obtuvo la lista de países activos con éxito'
            ]
        );
    }

    public function obtenerDetallePaises(int $pkPaises) {
        $paises = $this->paisesRepository->obtenerDetallePaises($pkPaises);

        return response()->json(
            [
                'paises'  => $paises,
                'mensaje' => 'Se obtuvo el detalle del pais con éxito'
            ]
        );
    }

    public function actualizarPaises(array $paises, $file = null) {
        $this->paisesRepository->actualizarPaises($paises['pkPaises'], $paises['paises'], $file);

        return response()->json(
            [
                'title'   => 'Actualización exitosa',
                'mensaje' => 'Se actualizo correctamente'
            ]
        );
    }

    public function cambiarStatusPaises(int $pkPaises) {
        $status = $this->paisesRepository->cambiarStatusPaises($pkPaises);

        return response()->json(
            [
                'title'   => ($status ? 'Activar' : 'Inactivar').' pais',
                'mensaje' => 'Se '.($status ? 'activo' : 'inactivo').' el pais con éxito'
            ]
        );
    }
}