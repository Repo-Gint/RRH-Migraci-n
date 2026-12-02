<?php

namespace App\Services\Admin\Catalogos;

use App\Repositories\Admin\Catalogos\EstadoCivilRepository;

class EstadoCivilService
{
    protected EstadoCivilRepository $estadoCivilRepository;

    public function __construct(
        EstadoCivilRepository $estadoCivilRepository
    )
    {
        $this->estadoCivilRepository = $estadoCivilRepository;
    }

    public function registrarestadoCivil(array $estadocivil) {
        $pkestadoCivil = $this->estadoCivilRepository->registrarestadoCivil($estadocivil);

        return response()->json(
            [
                'pkestadoCivil' => $pkestadoCivil,
                'mensaje'       => 'Se registro correctamente el Estado Civil',
                'title'         => 'Registro exitoso'
            ]
        );
    }

    public function obtenerListaestadoCivil() {
        $estadocivil = $this->estadoCivilRepository->obtenerListaestadoCivil();

        return response()->json(
            [
                'estadocivil' => $estadocivil,
                'mensaje'     => 'Se obtuvo la información correctamente de el Estado Civil'
            ]
        );
    }

    public function obtenerDetalleestadoCivil(int $pkestadoCivil) {
        $estadocivil = $this->estadoCivilRepository->obtenerDetalleestadoCivil($pkestadoCivil);

        return response()->json(
            [
                'estadocivil' => $estadocivil,
                'mensaje'     => 'Se obtuvo el detalle del Estado Civil'
            ]
        );
    }

    public function actualizarestadoCivil(array $estadocivil) {
        $this->estadoCivilRepository->actualizarestadoCivil($estadocivil['pkestadoCivil'], $estadocivil['estadocivil']);

        return response()->json(
            [
                'title'   => 'Actualización exitosa',
                'mensaje' => 'Se actulizo correctamente el Estado Civil'
            ]
        );
    }

    
}
