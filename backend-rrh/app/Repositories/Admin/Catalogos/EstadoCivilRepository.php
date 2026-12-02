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

    public function obtenerListaestadoCivil() {
        $query = CatEstadoCivil::select(
            'id_marital_status',
            'status',
            'slug'
        );

        return $query->get();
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
        $actulizar = CatEstadoCivil::findOrFail($id);

        $actulizar->status = $estadocivil['status'];
        $actulizar->slug   = $estadocivil['slug'];

        $actulizar->save();
    }
}
