import axios from "axios";
import {ref} from "vue";

export default function useStudent(){

  let students = ref([])


  const fetchStudents = async() => {
    try {
      let response = await axios.get("api/students")

      students.value = response.data.data

      // console.log(response.data);

    } catch(error)  {
      console.log(error)
    }

  }
  return {fetchStudents, students};




}