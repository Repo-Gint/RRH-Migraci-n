<div align="center">

# 🏢 Sistema Integral de Recursos Humanos (RRH — GI LATAM)

**Plataforma corporativa Full-Stack para la gestión del capital humano, administración de catálogos organizacionales y alta integral de colaboradores.**

[![Angular](https://img.shields.io/badge/Frontend-Angular_Standalone-DD0031?style=for-the-badge&logo=angular&logoColor=white)](https://angular.dev/)
[![Laravel](https://img.shields.io/badge/Backend-PHP_/_Laravel-FF2D20?style=for-the-badge&logo=laravel&logoColor=white)](https://laravel.com/)
[![MySQL](https://img.shields.io/badge/Database-MySQL-4479A1?style=for-the-badge&logo=mysql&logoColor=white)](https://www.mysql.com/)
[![GSAP](https://img.shields.io/badge/UI_&_Motion-GSAP_3D-88CE02?style=for-the-badge&logo=greensock&logoColor=black)](https://gsap.com/)

</div>

---

## 📋 Descripción General

**RRH - GI LATAM** es una solución web empresarial desarrollada para centralizar, estandarizar y automatizar la operación del departamento de **Recursos Humanos**.

El sistema combina una interfaz moderna bajo estética **Glassmorphism 3D** con una arquitectura de backend robusta en **Laravel**, garantizando el control de sesiones por token cifrado, expiración automática por inactividad y una estructura de catálogos normalizados que alimentan el proceso de **alta y gestión de empleados**.

---

## ✨ Módulos y Funcionalidades Principales

### 1. 🔐 Autenticación, Seguridad y Control de Sesión
* **Inicio de Sesión Interactivo (GSAP 3D):** Pantalla de acceso con física de arrastre (`Draggable` y `MorphSVGPlugin`), tarjeta *Glassmorphism* con borde luminoso dinámico y paleta corporativa Teal/Cian.
* **Sesiones Cifradas (`SHA-256`):** Cada inicio de sesión genera un token único cifrado almacenado en `tbl_sessions`, validado en cada petición protegida mediante `AuthTokenMiddleware`.
* **Interceptor HTTP Automático (`authInterceptor`):** Inyecta el encabezado `Authorization: Bearer <token>` de forma transparente en todas las solicitudes salientes hacia la API.
* **Cierre de Sesión por Inactividad (`Inactivity`):** Servicio reactivo ejecutado fuera de `NgZone` (optimizando ciclos de detección de cambios en Angular) que detecta ausencia de interacción del usuario (`mousemove`, `mousedown`, `keydown`, `touchstart`, `scroll`), revoca el token en el servidor, limpia el almacenamiento local y notifica mediante `SweetAlert2`.
* **Protección de Rutas (`AuthGuard`) y Permisos:** Bloqueo de acceso no autorizado a rutas privadas (`/admin/**`) y carga dinámica de permisos por usuario (`cat_permissions` y `tbl_user_permissions`).

---

### 2. 🗂️ Catálogos Organizacionales y Académicos *(Operativos)*
Módulos con operaciones completas de **Registro** y **Consulta** integrados en el panel de navegación lateral (*Sidenav*):

* **Estructura Corporativa:**
  * 🌍 **Países:** Alta y consulta de países operativos.
  * 🏢 **Empresas:** Registro y administración de razones sociales del grupo.
  * 🏛️ **Departamentos:** Gestión de áreas y departamentos internos.
* **Catálogos Académicos y de Perfil Laboral:**
  * 💍 **Estado Civil:** Catálogo base para información personal del colaborador.
  * 📄 **Comprobante de Estudios:** Registro y consulta de documentación académica avalada.
  * 🎓 **Estudios:** Niveles de escolaridad y formación profesional.
  * 💼 **Posiciones:** Catálogo de puestos y cargos dentro de la organización.
  * 🪪 **Tipo de Empleado:** Clasificación contractual y operativa del personal.
  * 👨‍👩‍👧 **Parentesco:** Catálogo de relaciones familiares para contactos de emergencia y beneficiarios.

---

### 3. 👥 Gestión de Empleados *(En desarrollo — Próxima fase)*
Plataforma centralizada diseñada para el personal de Recursos Humanos:
* **Alta de Colaboradores:** Formulario integral para registrar nuevos ingresos en la empresa.
* **Vinculación Organizacional:** Asignación directa de país, empresa, departamento, posición, tipo de empleado y nivel académico desde los catálogos maestros.
* **Expediente y Directorio:** Consulta, actualización de datos laborales y control de estatus activo/inactivo del personal.

---

## 🏗️ Arquitectura del Repositorio

El proyecto sigue una estructura **Monorepo** desacoplada entre cliente SPA y API RESTful:

```text
RRH-Migraci-n/
├── frontend-rrh/                         # Aplicación Web SPA (Angular)
│   └── src/
│       ├── app/
│       │   ├── admin/
│       │   │   ├── components/
│       │   │   │   └── sidenav/          # Menú lateral colapsable con submenús dinámicos
│       │   │   ├── home/                 # Layout principal e inicio de vigilancia de inactividad
│       │   │   ├── modules/              # Módulos funcionales (Países, Empresas, Deptos, Académicos, Empleados)
│       │   │   └── services/
│       │   │       ├── api/              # Servicios HTTP de consumo a Laravel (Usuarios, Catálogos)
│       │   │       ├── inactivity/       # Control de expiración de sesión fuera de NgZone
│       │   │       ├── messages/         # Wrapper centralizado de alertas SweetAlert2
│       │   │       └── modal/            # Gestión de ventanas modales
│       │   ├── auth/
│       │   │   ├── login/                # Vista de acceso con animación GSAP y formularios reactivos
│       │   │   └── services/             # Servicio de autenticación
│       │   ├── guards/                   # AuthGuard (CanActivate / CanActivateChild)
│       │   └── interceptors/             # authInterceptor (Bearer Token)
│       └── enviroments/                  # Configuración de URL base de la API
│
└── backend-rrh/                          # API RESTful (PHP / Laravel)
    ├── app/
    │   ├── Http/
    │   │   ├── Controllers/              # Controladores REST (Auth, Catálogos, Empleados)
    │   │   └── Middleware/               # AuthTokenMiddleware (validación de sesión SHA-256)
    │   ├── Models/                       # Modelos Eloquent (Usuarios, TblSessions, Catálogos)
    │   ├── Repositories/                 # Capa de consultas y persistencia en MySQL
    │   └── Services/                     # Lógica de negocio y reglas de validación
    └── routes/
        └── api.php                       # Definición de rutas públicas y protegidas
