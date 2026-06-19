import { computed, reactive } from "vue";
import axios from 'axios';

const state = reactive({
  authenticated: false,
  user: {},
});

export default function useAuth() {
  const authenticated = computed(() => state.authenticated);

  const user = computed(() => state.user);

  const setAuthenticated = (authenticated) => {
    state.authenticated = authenticated;
  };

  const setUser =(user) => {
    state.user = user;

  }

  const login = async() =>{
    await axios.get("/sanctum/csrf-cookie");
    try {
      const response = await axios.post('/login', form )
      console.log(response);
    }catch(error) {
      console.log(error);
    }

  
    const response = await axios.post('/login', form )

    console.log(response);


  }
  return {
    authenticated,
    user,
    login,
  };
}
