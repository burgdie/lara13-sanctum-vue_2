import axios from "axios";
import {ref} from "vue";

export default function useSection() {
  
  const sections = ref([]);

  const fetchSections = async (class_id) => {
    try {
      const response = await axios.get('/api/sections', {
        params: { class_id },
      });

      sections.value = response.data;

    }catch(error) {
      console.log(error);

    }
  };

  return {sections, fetchSections}

}
