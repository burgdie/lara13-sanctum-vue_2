<?php

namespace App\Models;


use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Http\Request;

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

    public function scopeSearch(Builder $query, Request $request)
    {
        return $query->where(function ($query) use ($request) {
            $query->when($request->search && $request->class_id, function ($query) use ($request) {
                $query->where(function ($query) use ($request) {
                    $query->where('name', 'LIKE', "%" . $request->search . "%")
                        ->orWhere('email', 'LIKE', "%" . $request->search . "%");
                })
                    ->where('class_id', $request->class_id);
            })->when($request->search, function ($query) use ($request) {
                $query->where('name', 'LIKE', "%" . $request->search . "%")
                    ->orWhere('email', 'LIKE', "%" . $request->search . "%");
            })
                ->when($request->class_id, function ($query) use ($request) {
                    $query->where('class_id', $request->class_id);
                });
        });
    }
}
