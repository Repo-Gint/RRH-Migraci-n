<?php

namespace App\Repositories\Admin\Catalogos;

use App\Models\CatComprobanteEstudios;
use App\Models\CatEstadoCivil;
use App\Models\CatEstudios;
use App\Models\TblEmpleados;
use Illuminate\Support\Facades\DB;

class EmpleadosRepository
{
        public function registrarEmpleado(array $empleado, string $conn, array $rutasFotos = []) {
            return DB::connection($conn)->transaction(function () use ($empleado, $conn, $rutasFotos) {
        
                // 1. TABLA PRINCIPAL: tbl_employee
                $registro = new TblEmpleados();
                $registro->setConnection($conn);
        
                $registro->id_position      = $empleado['id_position'];
                $registro->id_type_employee = $empleado['id_type_employee'];
                $registro->id_company       = $empleado['id_company'];
                $registro->id_parent        = $empleado['id_parent'] ?? 0;
                $registro->id_output        = $empleado['id_output'] ?? 0;
                $registro->Slug             = $empleado['slug'];
                $registro->Name             = $empleado['name'];
                $registro->Paternal         = $empleado['paternal'];
                $registro->Maternal         = $empleado['maternal'];
                $registro->Photo            = $rutasFotos[0] ?? ($empleado['photo'] ?? ''); 
                $registro->busines_mail     = $empleado['busines_mail'];
                $registro->active           = 1;
        
                $registro->save();
                $idEmployee = $registro->id_employee;
        
                // 1.1 Evidencias fotográficas adicionales (si aplica)
                if (!empty($rutasFotos)) {
                    foreach ($rutasFotos as $path) {
                        DB::connection($conn)->table('tbl_photo_evidence')->insert([
                            'id_employee'        => $idEmployee,
                            'url_evidence_image' => $path
                        ]);
                    }
                }
        
                // 2. TABLA: tbl_employee_contacts (Soporta 1 o varios contactos)
                if (!empty($empleado['contacts'])) {
                    // Si mandan un array de contactos: [ ['id_relationships' => 1, ...], [...] ]
                    $contactos = isset($empleado['contacts'][0]) ? $empleado['contacts'] : [$empleado['contacts']];
                    
                    foreach ($contactos as $contacto) {
                        DB::connection($conn)->table('tbl_employee_contacts')->insert([
                            'id_employee'      => $idEmployee,
                            'id_relationships' => $contacto['id_relationships'] ?? 0,
                            'email'            => $contacto['email'] ?? '',
                            'personal_phone'   => $contacto['personal_phone'] ?? '',
                            'acquaintance'     => $contacto['acquaintance'] ?? '',
                        ]);
                    }
                }
        
                // 3. TABLA: tbl_employee_hiring
                DB::connection($conn)->table('tbl_employee_hiring')->insert([
                    'id_employee'      => $idEmployee,
                    'id_position'      => $empleado['id_position'],
                    'id_company'       => $empleado['id_company'],
                    'id_type_employee' => $empleado['id_type_employee'],
                    'id_type_hiring'   => $empleado['hiring']['id_type_hiring'] ?? 0,
                    'id_departament'   => $empleado['hiring']['id_departament'] ?? 0,
                    'code'             => $empleado['hiring']['code'] ?? '',
                    'hirig_date'       => $empleado['hiring']['hirig_date'] ?? '',
                ]);
        
                // 4. TABLA: tbl_employee_personal_info
                $personal = $empleado['personal_info'] ?? [];
                DB::connection($conn)->table('tbl_employee_personal_info')->insert([
                    'id_employee'        => $idEmployee,
                    'id_marital_status'  => $personal['id_marital_status'] ?? 0,
                    'gender'             => $personal['gender'] ?? '',
                    'nss'                => $personal['nss'] ?? '',
                    'rfc'                => $personal['rfc'] ?? '', // RFC
                    'curp'               => $personal['curp'] ?? '',
                    'ine'                => $personal['ine'] ?? '',
                    'education'          => $personal['education'] ?? '',
                    'proof_of_education' => $personal['proof_of_education'] ?? '',
                    'children'           => $personal['children'] ?? '0',
                    'infonavit_loan'     => $personal['infonavit_loan'] ?? 'No',
                    'fonacot_loan'       => $personal['fonacot_loan'] ?? 'No',
                    'blood_type'         => $personal['blood_type'] ?? '',
                    'allergies'          => $personal['allergies'] ?? 'Ninguna',
                ]);
        
                // 5. TABLA: tbl_employee_birth_info
                $birth = $empleado['birth_info'] ?? [];



                DB::connection($conn)->table('tbl_employee_birth_info')->insert([
                    'id_employee'   => $idEmployee,
                    'id_country'    => $birth['id_country'] ?? 0,
                    'date_of_birth' => $birth['date_of_birth'] ?? ($empleado['birthdate'] ?? ''),
                    'locality'      => $birth['locality'] ?? '',
                    'municipality'  => $birth['municipality'] ?? '',
                    'state'         => $birth['state'] ?? '',
                ]);
        
                // 6. TABLA: tbl_employee_address
                $address = $empleado['address'] ?? [];
                DB::connection($conn)->table('tbl_employee_address')->insert([
                    'id_employee' => $idEmployee,
                    'id_country'  => $address['id_country'] ?? 0,
                    'address'     => $address['address'] ?? '',
                    'municipality'=> $address['municipality'] ?? '',
                    'state'       => $address['state'] ?? '',
                    'locality'    => $address['locality'] ?? '',
                    'postal_code' => $address['postal_code'] ?? '',
                ]);
        
                return $idEmployee;
            });
        }

    public function registrarEmpleadoIntranet(array $empleado, string $conn) {

    $registro = new TblEmpleados();
        $registro->setConnection($conn);

        $registro->id_position      = $empleado['id_position'];
        $registro->id_companies     = $empleado['id_company']; 
        $registro->Code             = $empleado['slug'];       
        $registro->Name             = $empleado['name'];       
        $registro->Paternal         = $empleado['paternal'];   
        $registro->Maternal         = $empleado['maternal'];   
        $registro->busines_mail     = $empleado['busines_mail'];
        $registro->birthdate        = $empleado['birthdate'];
        $registro->photo            = $empleado['photo'];
        $registro->active           = 1;
        $registro->id_departaments  = 1; 
        $registro->id_motivos_baja  = 1; 
        
        $registro->save();

        return $registro->id_employee;
    }

    public function obtenerListaEmpleados()
{
    return TblEmpleados::from('tbl_employee')
        ->leftJoin('tbl_employee_hiring', 'tbl_employee.id_employee', '=', 'tbl_employee_hiring.id_employee')
        ->leftJoin('tbl_employee_birth_info', 'tbl_employee.id_employee', '=', 'tbl_employee_birth_info.id_employee')
        ->select(
            'tbl_employee.id_employee',
            'tbl_employee.id_position',
            'tbl_employee.id_type_employee',
            'tbl_employee.id_company',
            'tbl_employee.id_parent',
            'tbl_employee.id_output',
            'tbl_employee.Slug as slug',
            'tbl_employee.Name as name',
            'tbl_employee.Paternal as paternal',
            'tbl_employee.Maternal as maternal',
            'tbl_employee.Photo as photo',
            'tbl_employee.busines_mail',
            'tbl_employee.active',
            'tbl_employee_hiring.code',
            'tbl_employee_hiring.id_departament',
            'tbl_employee_hiring.hirig_date',
            'tbl_employee_birth_info.date_of_birth as birthdate'
        )
        ->get();
}

public function obtenerDetalleEmpleado(int $pkEmpleado)
{
    $empleado = TblEmpleados::from('tbl_employee')
        ->leftJoin('tbl_employee_hiring', 'tbl_employee.id_employee', '=', 'tbl_employee_hiring.id_employee')
        ->leftJoin('tbl_employee_personal_info', 'tbl_employee.id_employee', '=', 'tbl_employee_personal_info.id_employee')
        ->leftJoin('tbl_employee_birth_info', 'tbl_employee.id_employee', '=', 'tbl_employee_birth_info.id_employee')
        ->leftJoin('tbl_employee_address', 'tbl_employee.id_employee', '=', 'tbl_employee_address.id_employee')
        ->select(
            // Tabla principal: tbl_employee
            'tbl_employee.id_employee',
            'tbl_employee.id_position',
            'tbl_employee.id_type_employee',
            'tbl_employee.id_company',
            'tbl_employee.id_parent',
            'tbl_employee.id_output',
            'tbl_employee.Slug as slug',
            'tbl_employee.Name as name',
            'tbl_employee.Paternal as paternal',
            'tbl_employee.Maternal as maternal',
            'tbl_employee.Photo as photo',
            'tbl_employee.busines_mail',
            'tbl_employee.active',

            // Tabla: tbl_employee_hiring
            'tbl_employee_hiring.id_type_hiring',
            'tbl_employee_hiring.id_departament',
            'tbl_employee_hiring.code',
            'tbl_employee_hiring.hirig_date',

            // Tabla: tbl_employee_personal_info
            'tbl_employee_personal_info.id_marital_status',
            'tbl_employee_personal_info.gender',
            'tbl_employee_personal_info.nss',
            'tbl_employee_personal_info.rc',
            'tbl_employee_personal_info.curp',
            'tbl_employee_personal_info.ine',
            'tbl_employee_personal_info.education',
            'tbl_employee_personal_info.proof_of_education',
            'tbl_employee_personal_info.children',
            'tbl_employee_personal_info.infonavit_loan',
            'tbl_employee_personal_info.fonacot_loan',
            'tbl_employee_personal_info.blood_type',
            'tbl_employee_personal_info.allergies',

            // Tabla: tbl_employee_birth_info
            'tbl_employee_birth_info.id_country as birth_id_country',
            'tbl_employee_birth_info.date_of_birth',
            'tbl_employee_birth_info.locality as birth_locality',
            'tbl_employee_birth_info.municipality as birth_municipality',
            'tbl_employee_birth_info.state as birth_state',

            // Tabla: tbl_employee_address
            'tbl_employee_address.id_country as address_id_country',
            'tbl_employee_address.address',
            'tbl_employee_address.municipality as address_municipality',
            'tbl_employee_address.state as address_state',
            'tbl_employee_address.locality as address_locality',
            'tbl_employee_address.postal_code'
        )
        ->where('tbl_employee.id_employee', $pkEmpleado)
        ->first();

    if (!$empleado) {
        return null;
    }

    $empleado->contacts = DB::table('tbl_employee_contacts')
        ->where('id_employee', $pkEmpleado)
        ->select(
            'id_employee_contacts',
            'id_relationships',
            'email',
            'personal_phone',
            'acquaintance'
        )
        ->get();

    $empleado->photo_evidence = DB::table('tbl_photo_evidence')
        ->where('id_employee', $pkEmpleado)
        ->select('url_evidence_image')
        ->get();

    return $empleado;
}

    public function obtenerListaEstudios(){
        $query = CatEstudios::select(
            'id_studies',
            'studies',
            'slug'
        );
        return $query->get();
    }

    public function obtenerListaComprobanteEstudios() {
        $query = CatComprobanteEstudios::select(
            'id_proof_of_study',
            'proof_of_study',
            'slug'
        );
        return $query->get();
    }

    public function obtenerListaEstadoCivil() {
        $query = CatEstadoCivil::select(
            'id_marital_status',
            'status',
            'slug'
        );

        return $query->get();
    }

    public function ObtenerListaGenero() {}

    public function actualizarEmpleado(int $id, array $empleado) {
        $actualizar = TblEmpleados::findOrFail($id);
        $actualizar->id_position      = $empleado['id_position']; 
        $actualizar->id_type_employee = $empleado['id_type_employee']; 
        $actualizar->id_company       = $empleado['id_company'];
        $actualizar->id_parent        = $empleado['id_parent'];
        $actualizar->id_output        = $empleado['id_output'];
        $actualizar->slug             = $empleado['slug'];
        $actualizar->name             = $empleado['name'];
        $actualizar->paternal         = $empleado['paternal'];
        $actualizar->maternal         = $empleado['maternal'];
        $actualizar->birthdate        = $empleado['birthdate'];
        $actualizar->photo            = $empleado['photo'];
        $actualizar->busines_mail     = $empleado['busines_mail'];

        $actualizar->save();
    }

    
}