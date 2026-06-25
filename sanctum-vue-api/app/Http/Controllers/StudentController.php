<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreStudentRequest;
use App\Http\Resources\StudentResource;
use App\Models\Student;
use Illuminate\Http\Request;

class StudentController extends Controller
{
  public function index()
  {
    $studentsQuery = Student::with(['class', 'section']);

    return StudentResource::collection(
      $studentsQuery->paginate(10)
    );
  }

  public function store(StoreStudentRequest $request){
    $student = Student::create($request->validated());

    return response()->json([
      'message' => 'Student created successfully',
    ], 201);

  }
}
