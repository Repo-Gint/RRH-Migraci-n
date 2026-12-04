<?php

namespace App\Repositories\Admin\Catalogos;

use App\Models\CatDepartamentos;
use Illuminate\Support\Facades\DB;

class DepartamentosRepository
{
    public function registrarDepartamentos(array $departamento)
    {
        $registro = new CatDepartamentos();

        $registro->departaments_en = $departamento['departaments_en'];
        $registro->departaments_es = $departamento['departaments_es'];
        $registro->acronym         = $departamento['acronym'];
        $registro->active          = 1;

        $registro->save();

        return $registro->id_departaments;
    }

    public function obtenerListaDepartamentos(int $page, int $perPage, string $search, string $status = 'todos')
    {
        $query = CatDepartamentos::select(
            'id_departaments',
            'departaments_en',
            'departaments_es',
            'acronym',
            'active',
            DB::raw("CASE WHEN active = 1 THEN 'Activo' ELSE 'Inactivo' END AS estado")
        );

        if ($search !== '') {
            $query->where(function ($q) use ($search) {
                $q->where('departaments_es', 'LIKE', "%{$search}%")
                  ->orWhere('departaments_en', 'LIKE', "%{$search}%")
                  ->orWhere('acronym', 'LIKE', "%{$search}%");
            });
        }

        if ($status === 'activos') {
            $query->where('active', 1);
        } elseif ($status === 'inactivos') {
            $query->where('active', 0);
        }

        return $query->paginate($perPage, ['*'], 'page', $page);
    }

    public function obtenerDetalleDepartamentos(int $pkDepartamento)
    {
        return CatDepartamentos::select(
            'id_departaments',
            'departaments_en',
            'departaments_es',
            'acronym',
            'active'
        )
        ->where('id_departaments', $pkDepartamento)
        ->first();
    }

    public function actualizarDepartamento(int $id, array $departamento)
    {
        $actualizar = CatDepartamentos::findOrFail($id);

        $actualizar->departaments_en = $departamento['departaments_en'];
        $actualizar->departaments_es = $departamento['departaments_es'];
        $actualizar->acronym         = $departamento['acronym'];
        $actualizar->save();
    }

    public function cambiarStatusDepartamento(int $pkDepartamento): bool
    {
        $departamento = CatDepartamentos::findOrFail($pkDepartamento);
        $departamento->active = $departamento->active == 1 ? 0 : 1;
        $departamento->save();

        return (bool) $departamento->active;
    }
}