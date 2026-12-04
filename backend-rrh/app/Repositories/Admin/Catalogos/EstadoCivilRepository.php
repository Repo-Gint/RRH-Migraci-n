<?php

namespace App\Repositories\Admin\Catalogos;

use App\Models\CatEstadoCivil;

class EstadoCivilRepository
{
    public function registrarestadoCivil(array $estadocivil) {
        $registro = new CatEstadoCivil();

        $registro->status = $estadocivil['status'];
        $registro->slug   = $estadocivil['slug'];

        $registro->save();
        return $registro->id_marital_status;
    }

    public function obtenerListaestadoCivil(int $page, int $perPage, string $search) {
        $query = CatEstadoCivil::select(
            'id_marital_status',
            'status',
            'slug'
        )
        ->where(function ($q) use ($search) {
            $q->where('status', 'LIKE', "%{$search}%")
              ->orWhere('slug', 'LIKE', "%{$search}%");
        });

        return $query->paginate($perPage, ['*'], 'page', $page);
    }

    public function obtenerDetalleestadoCivil(int $pkestadoCivil) {
        $query = CatEstadoCivil::select(
            'id_marital_status',
            'status',
            'slug'
        )
        ->where('id_marital_status', $pkestadoCivil);

        return $query->first();
    }

    public function actualizarestadoCivil(int $id, array $estadocivil) {
        $actualizar = CatEstadoCivil::findOrFail($id);

        $actualizar->status = $estadocivil['status'];
        $actualizar->slug   = $estadocivil['slug'];

        $actualizar->save();
    }
}
