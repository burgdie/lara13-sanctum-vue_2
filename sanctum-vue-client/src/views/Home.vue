<script setup>
  import { reactive, ref } from 'vue';

  import useAuth from "@/composable/useAuth"
  import Navigation from "@/components/Navigation.vue"


  const form = reactive({
    email: 'admin@admin.com',
    password: 'password',
  });


  const { login: loginAction, errors } = useAuth();
  const errorMessage = ref('');

  const login = async () => {
    errorMessage.value = '';

    try {
      await loginAction(form);
    } catch (error) {
      errorMessage.value = 'Login failed. Check the API connection and credentials.';
    }
  }
</script>

<template>
  <div>
    <Navigation/>
    <form action="" method="POST" @submit.prevent="login">
      <input 
        v-model="form.email"
        type="text"
        name="email"
        id="email"
        placeholder="Email"
      >
      <p v-if="errors.email">{{ errors.email[0] }}</p>
      <input 
        v-model="form.password"
        type="password"
        name="password"
        id="password"
        placeholder="Password"
      >
      <button type="submit">Login</button>
      <p v-if="errors.password">{{ errors.password[0] }}</p>
    </form>
  </div>
</template>
