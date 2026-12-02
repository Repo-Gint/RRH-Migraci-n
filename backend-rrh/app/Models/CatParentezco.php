<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class CatParentezco extends Model
{
    use HasFactory;

    public $timestamps = false;
    protected $primaryKey = 'id_relationships';
    protected $table      = 'cat_relationships';

    protected $fillable = [
        'id_relationships',
        'relationships',
        'slug',
        'active'
    ];
}
