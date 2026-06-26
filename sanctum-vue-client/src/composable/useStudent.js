import axios from "axios";
import {ref, watch, computed} from "vue";

export default function useStudent(){

  let students = ref([]),
   errors = ref({}),
   metaData = ref({}),
   search = ref(""),
   pageNumber = ref(1);


  let studentsUrl = computed(() => {
  let url = new URL("http://sanctum-vue-api.test/api/students");

  url.searchParams.append("page", pageNumber.value);

  if (search.value) {
    url.searchParams.append("search", search.value);
  }

  return url;
  });

  const fetchStudents = async() => {
    try {
      let response = await axios.get("api/students", {
        params: {
          page: pageNumber.value,
          search: search.value || undefined,
        },
      });


      students.value = response.data.data;
      metaData.value = response.data.meta;

    } catch(error)  {
      console.log(error)
    }

  };

  const createStudent = async (form) => {
    try {
      let response = await axios.post('api/students', form)

      return response;


    }catch(error) {
      if(error.response.status === 422){
       errors.value = error.response.data.errors;

      }
      return Promise.reject(null);

    }

  }

  const updateStudent = async (id, form) => {
    try {

      let response = await axios.put('api/students/' + id, form)

      return response;


    }catch(error) {
      if(error.response.status === 422){
       errors.value = error.response.data.errors;

      }
      return Promise.reject(null);

    }

  }

  const deleteStudent = async(id) => {
    try {
     let response = axios.delete("api/students/" + id);

     return response;

    }catch(error) {
      console.log(error)
      return Promise.reject(null);

    }


  }

  const getStudent = async (id) => {
    let response = await axios.get("api/students/" + id)

    return response.data;
  }

  const updatedPageNumber = (link) => {
    if (!link.url || link.active) {
      return;
    }

    pageNumber.value = new URL(link.url).searchParams.get("page");

  }

  watch(
     () => studentsUrl.value,
     (updateStudentsUrl) =>  {
      fetchStudents()
    }
  );

  watch(
    () => search.value,
    (newValue) => {
      if (newValue) {
        pageNumber.value = 1;
      }
    }
  );

  return {
    fetchStudents,
    students,
    createStudent,
    errors,
    updateStudent,
    getStudent,
    deleteStudent,
    metaData,
    pageNumber,
    updatedPageNumber,
    search,
  };

}
