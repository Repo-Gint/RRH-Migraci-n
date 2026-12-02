<?php

namespace App\Repositories\Admin\Catalogos;

use App\Models\CatParentezco;

class ParentezcoRepository
{
    public function registrarParentezco(array $parentezco) {
        $registro = new CatParentezco();

        $registro->relationships = $parentezco['relationships'];
        $registro->slug          = $parentezco['slug'];

        $registro->save();

        return $registro->id_relationships;
    }

    public function obtenerListaParentezco() {
        $query = CatParentezco::select(
            'id_relationships',
            'relationships',
            'slug'
        );

        return $query->get();
    }

    public function obtenerDetalleParentezco(int $pkParentezco) {
        $query = CatParentezco::select(
            'id_relationships',
            'relationships',
            'slug'
        )
        ->where('id_relationships', $pkParentezco);

        return $query->first();
    }

    public function actualizarParentezco(int $id, array $parentezco) {
        $actualizar = CatParentezco::findOrFail($id);
        
        $actualizar->relationships = $parentezco['relationships'];
        $actualizar->slug          = $parentezco['slug'];

        $actualizar->save();
    }

    public function cambiarStatusParentezco(int $pkParentezco) {
        $parentezco = CatParentezco::findOrFail($pkParentezco);

        $parentezco->active = $parentezco->active ? 0 : 1;
        $parentezco->save();

        return $parentezco->active;
    }
}
