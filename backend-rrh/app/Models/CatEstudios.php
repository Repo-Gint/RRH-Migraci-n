<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class CatEstudios extends Model
{
    use HasFactory;

    public $timestamps = false;
    protected $primaryKey = 'id_studies';
    protected $table      = 'cat_studies';

    protected $fillable = [
        'id_studies',
        'studies',
        'slug'
    ];
}
