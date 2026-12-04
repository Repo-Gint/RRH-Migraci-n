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
Route::get('/empleados/obtenerRecursosRegistroEmpleado',                                      [EmpleadosController::class,            'obtenerRecursosRegistroEmpleado0']); 
Route::post('/empleados/registrarEmpleado',                                                   [EmpleadosController::class,            'registrarEmpleado']);
Route::get('/empleados/obtenerListaEmpleados',                                                [EmpleadosController::class,            'obtenerListaEmpleados']);
Route::get('/empleados/obtenerDetalleEmpleado/{pkEmpleado}',                                  [EmpleadosController::class,            'obtenerDetalleEmpleado']);
Route::put('/empleados/actualizarEmpleado',                                                   [EmpleadosController::class,            'actualizarEmpleado']);
Route::get('/empleados/cambiarStatusEmpleados/{pkEmpleado}',                                  [EmpleadosController::class,            'cambiarStatusEmpleados']);

//Paises
Route::post('/paises/registrarPaises',                                                        [PaisesController::class,               'registrarPaises']);
Route::post('/paises/obtenerListaPaises',                                                     [PaisesController::class,               'obtenerListaPaises']);
Route::get('/paises/obtenerListaPaisesActivos',                                               [PaisesController::class,               'obtenerListaPaisesActivos']);
Route::get('/paises/obtenerDetallePaises/{pkPaises}',                                         [PaisesController::class,               'obtenerDetallePaises']);
Route::put('/paises/actualizarPaises',                                                        [PaisesController::class,               'actualizarPaises']);
Route::get('/paises/cambiarStatusPaises/{pkPaises}',                                          [PaisesController::class,               'cambiarStatusPaises']);

//Parentezco
Route::post('/parentezco/registrarParentezco',                                                [ParentezcoController::class,            'registrarParentezco']);
Route::post('/parentezco/obtenerListaParentezco',                                             [ParentezcoController::class,            'obtenerListaParentezco']);
Route::get('/parentezco/obtenerDetalleParentezco/{pkParentezco}',                             [ParentezcoController::class,            'obtenerDetalleParentezco']);
Route::put('/parentezco/actualizarParentezco',                                                [ParentezcoController::class,            'actualizarParentezco']);
Route::get('/parentezco/cambiarStatusParentezco/{pkParentezco}',                              [ParentezcoController::class,            'cambiarStatusParentezco']);

//Empresas
Route::post('/empresas/registrarEmpresas',                                                    [EmpresasController::class,             'registrarEmpresas']);
Route::post('/empresas/obtenerListaEmpresas',                                                 [EmpresasController::class,             'obtenerListaEmpresas']);
Route::get('/empresas/obtenerDetalleEmpresas/{pkEmpresas}',                                   [EmpresasController::class,             'obtenerDetalleEmpresas']);
Route::put('/empresas/actualizarEmpresas',                                                    [EmpresasController::class,             'actualizarEmpresas']);
Route::get('/empresas/cambiarStatusEmpresas/{pkEmpresas}',                                    [EmpresasController::class,             'cambiarStatusEmpresas']);

// Departamentos
Route::post('/departamentos/registrarDepartamentos',                                          [DepartamentosController::class,        'registrarDepartamentos']);
Route::post('/departamentos/obtenerListaDepartamentos',                                       [DepartamentosController::class,        'obtenerListaDepartamentos']);
Route::get('/departamentos/obtenerDetalleDepartamentos/{pkDepartamento}',                     [DepartamentosController::class,        'obtenerDetalleDepartamentos']);
Route::put('/departamentos/actualizarDepartamento',                                           [DepartamentosController::class,        'actualizarDepartamento']);
Route::get('/departamentos/cambiarStatusDepartamento/{pkDepartamento}',                       [DepartamentosController::class,        'cambiarStatusDepartamento']);

//Estudios
Route::post('/estudios/registrarEstudios',                                                    [EstudiosController::class,             'registrarEstudios']);
Route::post('/estudios/obtenerListaEstudios',                                                 [EstudiosController::class,             'obtenerListaEstudios']);
Route::get('/estudios/obtenerDetalleEstudios/{pkEstudios}',                                   [EstudiosController::class,             'obtenerDetalleEstudios']);
Route::put('/estudios/actualizarEstudios',                                                    [EstudiosController::class,             'actualizarEstudios']);

//EstadoCivil
Route::post('/estadocivil/registrarestadoCivil',                                              [EstadoCivilController::class,           'registrarestadoCivil']);
Route::post('/estadocivil/obtenerListaestadoCivil',                                           [EstadoCivilController::class,           'obtenerListaestadoCivil']);
Route::get('/estadocivil/obtenerDetalleestadoCivil/{pkestadoCivil}',                          [EstadoCivilController::class,           'obtenerDetalleestadoCivil']);
Route::put('/estadocivil/actualizarestadoCivil',                                              [EstadoCivilController::class,           'actualizarestadoCivil']);

//Comprobante Estudios
Route::post('/comprobantesestudios/registrarcomprobanteEstudios',                             [ComprobanteEstudiosController::class,  'registrarcomprobanteEstudios']);
Route::post('/comprobantesestudios/obtenerListacomprobanteEstudios',                          [ComprobanteEstudiosController::class,  'obtenerListacomprobanteEstudios']);
Route::get('/comprobantesestudios/obtenerDetallecomprobanteEstudios/{pkcomprobanteEstudios}', [ComprobanteEstudiosController::class,  'obtenerDetallecomprobanteEstudios']);
Route::put('/comprobantesestudios/actualizarcomprobanteEstudios',                             [ComprobanteEstudiosController::class,  'actualizarcomprobanteEstudios']);

//Posicion
Route::post('/posiciones/registrarPosiciones',                                                [PoisicionesController::class, 'registrarPosiciones']);
Route::post('/posiciones/obtenerListaPosiciones',                                             [PoisicionesController::class, 'obtenerListaPosiciones']);
Route::get('/posiciones/obtenerDetallePosiciones/{pkPosiciones}',                             [PoisicionesController::class, 'obtenerDetallePosiciones']);
Route::put('/posiciones/actualizarPosiciones',                                                [PoisicionesController::class, 'actualizarPosiciones']);
Route::get('/posiciones/cambiarStatusPosiciones/{pkPosiciones}',                              [PoisicionesController::class, 'cambiarStatusPosiciones']);

//Tipo de Empleado
Route::post('/tipoempleado/registrartipoEmpleado',                                            [TipoEmpleadoController::class,         'registrartipoEmpleado']);
Route::post('/tipoempleado/obtenerListatipoEmpleado',                                         [TipoEmpleadoController::class,         'obtenerListatipoEmpleado']);
Route::get('/tipoempleado/obtenerDetalletipoEmpleado/{pkTipoempleado}',                       [TipoEmpleadoController::class,         'obtenerDetalletipoEmpleado']);
Route::put('/tipoempleado/actualizartipoEmpleado',                                            [TipoEmpleadoController::class,         'actualizartipoEmpleado']);
Route::get('/tipoempleado/cambiarStatusTipoEmpleado/{pkTipoempleado}',                        [TipoEmpleadoController::class,         'cambiarStatusPosiciones']);


Route::post('/usuarios/cerrarSesion',                                                         [UsuariosController::class, 'cerrarSesion']);