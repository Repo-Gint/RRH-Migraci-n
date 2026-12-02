<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class CatTipoEmpleado extends Model
{
    use HasFactory;

    public $timestamps = false;
    protected $primaryKey = 'id_type_employee';
    protected $table      = 'cat_type_employee';

    protected $fillable = [
        'id_type_employee',
        'type_employee',
        'slug',
        'active'
    ];
}
