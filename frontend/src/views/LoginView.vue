<script setup>
import { ref } from "vue";
import { useAuth } from "@/stores/auth";
import { useRoute, useRouter } from "vue-router";
const email = ref(""),
  password = ref(""),
  error = ref(""),
  busy = ref(false);
const route = useRoute(),
  router = useRouter(),
  auth = useAuth();
async function submit() {
  busy.value = true;
  try {
    await auth.login({ email: email.value, password: password.value });
    router.replace(route.query.next === "/user/orders" ? "/user/orders" : "/");
  } catch (e) {
    error.value = e.message;
  } finally {
    busy.value = false;
  }
}
</script>
<template>
  <div class="sign-form">
    <a href="/" class="close close--white">
      <span class="visually-hidden">Закрыть форму авторизации</span>
    </a>
    <div class="sign-form__title">
      <h1 class="title title--small">Авторизуйтесь на сайте</h1>
    </div>
    <form @submit.prevent="submit">
      <div class="sign-form__input">
        <label class="input">
          <span>E-mail</span>
          <input
            v-model.trim="email"
            type="email"
            required
            placeholder="example@mail.ru"
          />
        </label>
      </div>

      <div class="sign-form__input">
        <label class="input">
          <span>Пароль</span>
          <input
            v-model="password"
            type="password"
            required
            placeholder="***********"
          />
        </label>
      </div>
      <p role="alert">{{ error }}</p>
      <button :disabled="busy" type="submit" class="button">
        Авторизоваться
      </button>
    </form>
  </div>
</template>
