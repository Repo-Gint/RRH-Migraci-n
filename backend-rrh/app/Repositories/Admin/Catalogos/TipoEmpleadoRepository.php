<?php

namespace App\Repositories\Admin\Catalogos;

use App\Models\CatTipoEmpleado;

class TipoEmpleadoRepository
{
    public function registrartipoEmpleado(array $tipoempleado) {
        $registro = new CatTipoEmpleado();

        $registro->type_employee = $tipoempleado['type_employee'];
        $registro->slug          = $tipoempleado['slug'];
        $registro->active        = 1;

        $registro->save();

        return $registro->id_type_employee;
    }

    public function obtenerListatipoEmpleado(int $page, int$perPage, string $search) {$query = CatTipoEmpleado::select(
            'id_type_employee',
            'type_employee',
            'slug',
            'active'
        )
        ->where(function ($q) use ($search) {
            $q->where('type_employee', 'LIKE', "\%{$search}%")
              ->orWhere('slug', 'LIKE', "%{$search}%");
        });

        return $query->paginate($perPage, ['*'], 'page',$page);
    }

    public function obtenerDetalletipoEmpleado(int $pkTipoempleado) {
        $query = CatTipoEmpleado::select(
            'id_type_employee',
            'type_employee',
            'slug',
            'active'
        )
        ->where('id_type_employee', $pkTipoempleado);

        return $query->first();
    }

    public function actualizartipoEmpleado(int $id, array $tipoempleado) {
        $actualizar = CatTipoEmpleado::findOrFail($id);
        $actualizar->type_employee = $tipoempleado['type_employee'];
        $actualizar->slug          = $tipoempleado['slug'];

        $actualizar->save();
    }

    public function cambiarStatusTipoEmpleado(int $pkTipoempleado) {
        $tipoempleado = CatTipoEmpleado::findOrFail($pkTipoempleado);

        $tipoempleado->active = $tipoempleado->active ? 0 : 1;
        $tipoempleado->save();

        return $tipoempleado->active;
    }
}
