/** main.js  is the main entry point of our application becuase no matter which page is loaded 
 * this main.js file will be executes on every page
*/

import './assets/main.css'

import { createApp } from 'vue';
import App from './App.vue';
import router from './router';

import axios from 'axios';
import useAuth from "./composable/useAuth";


axios.defaults.baseURL = "http://l13_sanctum-vue.test" ;

axios.defaults.withCredentials = true;
axios.defaults.withXSRFToken = true;
axios.defaults.headers.common["Accept"] = "application/json";
axios.defaults.headers.common["X-Requested-With"] = "XMLHttpRequest";

const app = createApp(App)
const {attempt} = useAuth();



attempt().then(() => {
  app.use(router);
  app.mount('#app');


});


export default axios;
