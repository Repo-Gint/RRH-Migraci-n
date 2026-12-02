<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class CatEstadoCivil extends Model
{
    use HasFactory;

    public $timestamps = false;
    protected $primaryKey = 'id_marital_status';
    protected $table      = 'cat_marital_status';

    protected $fillable = [
        'id_marital_status',
        'status',
        'slug'
    ];
}
