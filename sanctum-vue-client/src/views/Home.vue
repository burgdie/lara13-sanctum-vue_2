<script setup>
  
  
</script>

<template>
  <div>
    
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
