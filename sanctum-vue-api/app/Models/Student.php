<?php

namespace App\Models;


use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Student extends Model
{
    /** @use HasFactory<\Database\Factories\StudentFactory> */
    use HasFactory;

    protected $guarded = [];

    /**
     * Summary of class
     * @return \Illuminate\Database\Eloquent\Relations\BelongsTo<Classes, Student>
     */
    public function class(){
        return $this->belongsTo(Classes::class, 'class_id');
    }

    /**
     * @return \Illuminate\Database\Eloquent\Relations\BelongsTo<Section, Student>
     */
    public function section()
    {
        return $this->belongsTo(Section::class, 'section_id');
    }
}
