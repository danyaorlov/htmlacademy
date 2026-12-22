import { createApp } from "vue";
import App from "./App.vue";
import "./assets/scss/app.scss";
const app = createApp(App);
import router from "./router";
import { createPinia } from "pinia";
app.use(createPinia());
app.use(router);
app.mount("#app");
