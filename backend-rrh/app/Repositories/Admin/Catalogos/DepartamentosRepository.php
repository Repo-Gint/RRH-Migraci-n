<?php

namespace App\Repositories\Admin\Catalogos;

use App\Models\CatDepartamentos;

class DepartamentosRepository
{
    public function registrarDepartamentos(array $departamento) {
        $registro = new CatDepartamentos();

        $registro->departaments_en = $departamento['departaments_en'];
        $registro->departaments_es = $departamento['departaments_es'];
        $registro->acronym         = $departamento['acronym'];
        $registro->active          = 1; 

        $registro->save();

        return $registro->id_departaments;
    }

    public function obtenerListaDepartamentos() {
        $query = CatDepartamentos::select(
            'id_departaments',
            'departaments_en',
            'departaments_es', 
            'acronym',
            'active'
        );

        return $query->get();
    }

    public function obtenerDetalleDepartamentos(int $pkDepartamento) {
        $query = CatDepartamentos::select(
            'id_departaments',
            'departaments_en',
            'departaments_es', 
            'acronym',
            'active'
        ) 
        ->where('id_departaments', $pkDepartamento);

        return $query->first();
    }

    public function actualizarDepartamento(int $id, array $departamento) {
        $actualizar = CatDepartamentos::findOrFail($id);
        
        $actualizar->departaments_en = $departamento['departaments_en']; 
        $actualizar->departaments_es = $departamento['departaments_es']; 
        $actualizar->acronym         = $departamento['acronym']; 
        $actualizar->save();
    }
}