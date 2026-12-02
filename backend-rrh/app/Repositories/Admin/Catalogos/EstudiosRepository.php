<?php

namespace App\Repositories\Admin\Catalogos;

use App\Models\CatEstudios;

class EstudiosRepository
{
    public function registrarEstudios(array $estudios) {
        $registro = new CatEstudios();

        $registro->studies = $estudios['studies'];
        $registro->slug    = $estudios['slug']; 

        $registro->save();
        return $registro->id_studies;
    }

    public function obtenerListaEstudios() {
        $query = CatEstudios::select(
            'id_studies',
            'studies',
            'slug'
        );

        return $query->get();
    }

    public function obtenerDetalleEstudios(int $pkEstudios) {
        $query = CatEstudios::select(
            'id_studies',
            'studies',
            'slug'
        )
        ->where('id_studies', $pkEstudios);

        return $query->first();
    }

    public function actualizarEstudios(int $id, array $estudios) {
        $actualizar = CatEstudios::findOrFail($id);

        $actualizar->studies = $estudios['studies']; 
        $actualizar->slug    = $estudios['slug'];

        $actualizar->save();
    }
}
