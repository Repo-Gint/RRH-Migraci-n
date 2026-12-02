<?php

use App\Http\Controllers\Admin\Catalogos\ComprobanteEstudiosController;
use App\Http\Controllers\Admin\Catalogos\DepartamentosController;
use App\Http\Controllers\Admin\Catalogos\EmpleadosController;
use App\Http\Controllers\Admin\Catalogos\EmpresasController;
use App\Http\Controllers\Admin\Catalogos\EstadoCivilController;
use App\Http\Controllers\Admin\Catalogos\EstudiosController;
use App\Http\Controllers\Admin\Catalogos\PaisesController;
use App\Http\Controllers\Admin\Catalogos\ParentezcoController;
use App\Http\Controllers\Admin\Catalogos\PoisicionesController;
use App\Http\Controllers\Admin\Catalogos\TipoEmpleadoController;
use App\Http\Controllers\Auth\Usuarios\UsuariosController;
use Illuminate\Support\Facades\Route;
// =========================================================================
// 1. (LOGIN)
// =========================================================================
Route::post('/usuarios/login', [UsuariosController::class, 'login']);

// Empleados    
Route::get('/empleados/obtenerRecursosRegistroEmpleado',                               [EmpleadosController::class,            'obtenerRecursosRegistroEmpleado0']); 
Route::post('/empleados/registrarEmpleado',                                            [EmpleadosController::class,            'registrarEmpleado']);
Route::get('/empleados/obtenerListaEmpleados',                                         [EmpleadosController::class,            'obtenerListaEmpleados']);
Route::get('/empleados/obtenerDetalleEmpleado/{pkEmpleado}',                           [EmpleadosController::class,            'obtenerDetalleEmpleado']);
Route::put('/empleados/actualizarEmpleado',                                            [EmpleadosController::class,            'actualizarEmpleado']);
Route::get('/empleados/cambiarStatusEmpleados/{pkEmpleado}',                           [EmpleadosController::class,            'cambiarStatusEmpleados']);

//Paises
Route::post('/paises/registrarPaises',                                                 [PaisesController::class,               'registrarPaises']);
Route::get('/paises/obtenerListaPaises',                                               [PaisesController::class,               'obtenerListaPaises']);
Route::get('/paises/obtenerDetallePaises/{pkPaises}',                                  [PaisesController::class,               'obtenerDetallePaises']);
Route::put('/paises/actualizarPaises',                                                 [PaisesController::class,               'actualizarPaises']);
Route::get('/paises/cambiarStatusPaises/{pkPaises}',                                   [PaisesController::class,               'cambiarStatusPaises']);

//Empresas
Route::post('/empresas/registrarEmpresas',                                             [EmpresasController::class,             'registrarEmpresas']);
Route::get('/empresas/obtenerListaEmpresas',                                           [EmpresasController::class,             'obtenerListaEmpresas']);
Route::get('/empresas/obtenerDetalleEmpresas/{pkEmpresas}',                            [EmpresasController::class,             'obtenerDetalleEmpresas']);
Route::put('/empresas/actualizarEmpresas',                                             [EmpresasController::class,             'actualizarEmpresas']);
Route::get('/empresas/cambiarStatusEmpresas/{pkEmpresas}',                             [EmpresasController::class,             'cambiarStatusEmpresas']);

//Departamentos
Route::post('/departamentos/registrarDepartamentos',                                   [DepartamentosController::class,        'registrarDepartamentos']);
Route::get('/departamentos/obtenerListaDepartamentos',                                 [DepartamentosController::class,        'obtenerListaDepartamentos']);
Route::get('/departamentos/obtenerDetalleDepartamentos/{pkDepartamento}',              [DepartamentosController::class,        'obtenerDetalleDepartamentos']);
Route::put('/departamentos/actualizarDepartamento',                                    [DepartamentosController::class,        'actualizarDepartamento']);
Route::get('/departamentos/cambiarStatusEmpresas/{pkEmpresas}',                        [DepartamentosController::class,        'cambiarStatusEmpresas']);

//Estudios
Route::post('/estudios/registrarEstudios',                                             [EstudiosController::class,             'registrarEstudios']);
Route::get('/estudios/obtenerListaEstudios',                                           [EstudiosController::class,             'obtenerListaEstudios']);
Route::get('/estudios/obtenerDetalleEstudios/{pkEstudios}',                            [EstudiosController::class,             'obtenerDetalleEstudios']);
Route::put('/estudios/actualizarEstudios',                                             [EstudiosController::class,             'actualizarEstudios']);

//EstadoCivil
Route::post('/estadocivil/registrarestadoCivil',                                       [EstadoCivilController::class,           'registrarestadoCivil']);
Route::get('/estadocivil/obtenerListaestadoCivil',                                     [EstadoCivilController::class,           'obtenerListaestadoCivil']);
Route::get('/estadocivil/obtenerDetalleestadoCivil/{pkestadoCivil}',                   [EstadoCivilController::class,           'obtenerDetalleestadoCivil']);
Route::put('/estadocivil/actualizarestadoCivil',                                       [EstadoCivilController::class,           'actualizarestadoCivil']);

//Comprobante Estudios
Route::post('/comprobanteesstudios/registrarcomprobanteEstudios',                      [ComprobanteEstudiosController::class,  'registrarcomprobanteEstudios']);
Route::get('/comprobantesestudios/obtenerListacomprobanteEstudios',                    [ComprobanteEstudiosController::class,  'obtenerListacomprobanteEstudios']);
Route::get('/comprobantesestudios/obtenerDetallecomprobanteEstudios/{pkestadoCivil}',  [ComprobanteEstudiosController::class,  'obtenerDetallecomprobanteEstudios']);
Route::put('/comprobantesestudios/actualizarcomprobanteEstudios',                      [ComprobanteEstudiosController::class,  'actualizarcomprobanteEstudios']);

//Posicion
Route::post('/posiciones/registrarPosiciones',                                         [PoisicionesController::class,          'registrarPosiciones']);
Route::get('/posiciones/obtenerListaPosiciones',                                       [PoisicionesController::class,          'obtenerListaPosiciones']);
Route::get('/posiciones/obtenerDetallePosiciones/{pkPosiciones}',                      [PoisicionesController::class,          'obtenerDetallePosiciones']);
Route::put('/posiciones/actualizarPosiciones',                                         [PoisicionesController::class,          'actualizarPosiciones']);
Route::get('/departamentos/cambiarStatusPosiciones/{pkPosiciones}',                    [PoisicionesController::class,          'cambiarStatusPosiciones']);

//Tipo de Empleado
Route::post('/tipoempleado/registrartipoEmpleado',                                     [TipoEmpleadoController::class,         'registrartipoEmpleado']);
Route::get('/tipoempleado/obtenerListatipoEmpleado',                                   [TipoEmpleadoController::class,         'obtenerListatipoEmpleado']);
Route::get('/tipoempleado/obtenerDetalletipoEmpleado/{pkTipoempleado}',                [TipoEmpleadoController::class,         'obtenerDetalletipoEmpleado']);
Route::put('/tipoempleado/actualizartipoEmpleado',                                     [TipoEmpleadoController::class,         'actualizartipoEmpleado']);
Route::get('/tipoempleado/cambiarStatusTipoEmpleado/{pkTipoempleado}',                 [TipoEmpleadoController::class,         'cambiarStatusPosiciones']);

//Parentezco
Route::post('/parentezco/registrarParentezco',                                         [ParentezcoController::class,            'registrarParentezco']);
Route::get('/parentezco/obtenerListaParentezco',                                       [ParentezcoController::class,            'obtenerListaParentezco']);
Route::get('/parentezco/obtenerDetalleParentezco/{pkParentezco}',                      [ParentezcoController::class,            'obtenerDetalleParentezco']);
Route::put('/parentezco/actualizarParentezco',                                         [ParentezcoController::class,            'actualizarParentezco']);
Route::get('/parentezco/cambiarStatusParentezco/{pkParentezco}',                       [ParentezcoController::class,            'cambiarStatusParentezco']);




Route::post('/usuarios/cerrarSesion',                                                  [UsuariosController::class, 'cerrarSesion']);