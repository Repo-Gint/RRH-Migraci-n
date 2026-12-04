<?php

namespace App\Repositories\Admin\Catalogos;

use App\Models\CatComprobanteEstudios;

class ComprobanteEstudiosRepository
{
    public function registrarcomprobanteEstudios(array $comprobanteestudios) {
        $registro = new CatComprobanteEstudios();

        $registro->proof_of_study = $comprobanteestudios['proof_of_study'];
        $registro->slug           = $comprobanteestudios['slug'];
        
        $registro->save();
        return $registro->id_proof_of_study;
    }

    public function obtenerListacomprobanteEstudios(int $page, int $perPage, string $search) {
        $query = CatComprobanteEstudios::select(
            'id_proof_of_study',
            'proof_of_study',
            'slug'
        )
        ->when($search !== '', function ($q) use ($search) {
            $q->where('proof_of_study', 'LIKE', "%{$search}%")
              ->orWhere('slug', 'LIKE', "%{$search}%");
        });

        return $query->paginate($perPage, ['*'], 'page', $page);
    }

    public function obtenerDetallecomprobanteEstudios(int $pkcomprobanteEstudios) {
        return CatComprobanteEstudios::select(
            'id_proof_of_study',
            'proof_of_study',
            'slug'
        )
        ->where('id_proof_of_study', $pkcomprobanteEstudios)
        ->first();
    }
    
    public function actualizarcomprobanteEstudios(int $id, array $comprobanteestudios) {
        $actualizar = CatComprobanteEstudios::findOrFail($id);

        $actualizar->proof_of_study = $comprobanteestudios['proof_of_study'];
        $actualizar->slug           = $comprobanteestudios['slug'];

        $actualizar->save();
    }
}