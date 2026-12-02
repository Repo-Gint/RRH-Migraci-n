<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class CatComprobanteEstudios extends Model
{
     use HasFactory;

    public $timestamps = false;
    protected $primaryKey = 'id_proof_of_study';
    protected $table      = 'cat_proof_of_study';

    protected $fillable = [
        'id_proof_of_study',
        'proof_of_study',
        'slug'
    ];
}
