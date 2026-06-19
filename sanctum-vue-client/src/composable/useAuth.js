import { computed, reactive } from "vue";
import axios from "axios";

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

  const setUser = (user) => {
    state.user = user;
  };


  const attempt = async () => {
    try {
      let response = await axios.get("/api/user");
      setAuthenticated(true);
      setUser(response.data);

      return response;
    } catch (error) {
      setAuthenticated(false);
      setUser({});
    }
  };

  const login = async (form) => {
    try {
      await axios.get("/sanctum/csrf-cookie");
      await axios.post("/login", form);
      return attempt();
    } catch (error) {
      throw error;
    }
  };

  return {
    authenticated,
    user,
    login,
    attempt,
  };
}
