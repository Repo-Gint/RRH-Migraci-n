<?php

namespace App\Repositories\Admin\Catalogos;

use App\Models\CatPosiciones;

class PosicionesRepository
{
    public function registrarPosiciones(array $posiciones){
        $registro = new CatPosiciones();

        $registro->code        = $posiciones['code'];
        $registro->position_es = $posiciones['position_es']; 
        $registro->position_en = $posiciones['position_en']; 
        $registro->slug        = $posiciones['slug'];
        $registro->active      = 1;

        $registro->save();

        return $registro->id_positions;
    }

    public function obtenerListaPosiciones() {
        $query = CatPosiciones::select(
            'id_positions',
            'code',
            'position_es',
            'position_en',
            'slug',
            'active'
        );
        
        return $query->get();
    }

    public function obtenerDetallePosiciones(int $pkPosiciones) {
        $query = CatPosiciones::select(
            'id_positions',
            'code',
            'position_es',
            'position_en',
            'slug',
            'active'
        )
        ->where('id_positions', $pkPosiciones);

        return $query->first();
    }

    public function actualizarPosiciones(int $id, array $posiciones) {
        $actualizar = CatPosiciones::findOrFail($id);

            $actualizar->code         = $posiciones['code'];
            $actualizar->position_es  = $posiciones['position_es'];
            $actualizar->position_en  = $posiciones['position_en'];
            $actualizar->slug         = $posiciones['slug'];

            $actualizar->save();
    }

    public function cambiarStatusPosiciones(int $pkPosiciones) {
        $posiciones = CatPosiciones::findOrFail($pkPosiciones);
        $posiciones->active = $posiciones->active ? 0 : 1;
        $posiciones->save();

        return $posiciones->active;
    }
}
