<?php

namespace App\Http\Requests;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateStudentRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return auth()->guard('sanctum')->check();
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
          'name' => ['required', 'string', 'max:255'],
          'email' => [
            'required',
            'string',
            'email',
            'max:255',
            Rule::unique('students', 'email')->ignore($this->route('student'))
          ],

          'class_id' => ['required', 'integer', 'exists:classes,id'],
          'section_id' => ['required', 'integer', 'exists:sections,id'],
        ];
    }

        public function attributes() {
        return [
          'name' => 'student name',
          'email' => 'student email',
          'class_id' => 'class',
          'section_id' => 'section',
        ];

    }
}
