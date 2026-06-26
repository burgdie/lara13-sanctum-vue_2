<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreStudentRequest;
use App\Http\Requests\UpdateStudentRequest;
use App\Http\Resources\StudentResource;
use App\Models\Student;
use Illuminate\Http\Request;

class StudentController extends Controller
{
  /**
   * Summary of index
   * @return \Illuminate\Http\Resources\Json\AnonymousResourceCollection
   */
  public function index(Request $request)
  {
    $studentsQuery = Student::with(['class', 'section'])
      ->search($request);

    return StudentResource::collection(
      $studentsQuery->paginate(10)->withQueryString()
    );
  }

  /**
   * Summary of store
   * @param StoreStudentRequest $request
   * @return \Illuminate\Http\JsonResponse
   */
  public function store(StoreStudentRequest $request){
    $student = Student::create($request->validated());

    return response()->json([
      'message' => 'Student created successfully',
    ], 201);

  }


  public function show(Student $student){

    return StudentResource::make($student);
  }

  public function update(UpdateStudentRequest $request, Student $student){
    $student->update($request->validated());

    return response()->json([
      'message' => 'Student updated successfully',
    ], 201);

  }

  public function destroy(Student $student)
  {
    $student->delete();

    return response()->json([
      'message' => 'Student deleted succesfully'

    ], 200);

  }

}
