<script setup>
import { useCart, useProfile } from "@/stores";
const cart = useCart();
const profile = useProfile();

import { ref } from "vue";
const error = ref("");
import { api } from "@/services";
const opened = ref(false);
async function save() {
  const { id, ...address } = profile.draft;
  address.userId = profile.user?.id;
  try {
    if (id) await api.addresses.update(id, address);
    else await api.addresses.create(address);
    await profile.refresh();
    profile.draft = {};
    opened.value = false;
    error.value = "";
  } catch (e) {
    error.value = e.message;
  }
}
async function remove(id) {
  try {
    await api.addresses.remove(id);
    profile.addresses = profile.addresses.filter((x) => x.id !== id);
    if (cart.delivery === id) cart.delivery = "pickup";
    if (profile.draft.id === id) profile.draft = {};
  } catch (e) {
    error.value = e.message;
  }
}
</script>
<template>
  <div class="layout__title"><h1 class="title title--big">Мои данные</h1></div>
  <div v-if="profile.user" class="user">
    <img width="72" :src="'/api' + profile.user.avatar" alt="" />
    <h2>{{ profile.user.name }}</h2>
    <p>{{ profile.user.phone }}</p>
  </div>
  <p role="alert">{{ error }}</p>
  <article
    v-for="a in profile.addresses"
    :key="a.id"
    class="sheet address-form"
  >
    <h3>{{ a.name }}</h3>
    <p>{{ a.street }}, д. {{ a.building }} {{ a.flat }} · {{ a.comment }}</p>
    <button
      class="button"
      @click="
        profile.draft = { ...a };
        opened = true;
      "
    >
      Изменить
    </button>
    <button class="button" @click="remove(a.id)">Удалить</button>
  </article>
  <button
    v-if="!opened"
    class="button"
    @click="
      profile.draft = {};
      opened = true;
    "
  >
    Добавить новый адрес
  </button>
  <form
    v-if="opened"
    class="sheet address-form address-form--opened"
    @submit.prevent="save"
  >
    <label class="input"
      >Название адреса<input
        v-model.trim="profile.draft.name"
        required /></label
    ><label
      v-for="(label, key) in {
        street: 'Улица',
        building: 'Дом',
        flat: 'Квартира',
        comment: 'Комментарий',
      }"
      :key="key"
      class="input"
      >{{ label
      }}<input
        v-model.trim="profile.draft[key]"
        :required="['street', 'building'].includes(key)" /></label
    ><button class="button">Сохранить</button>
    <button
      type="button"
      class="button"
      @click="
        profile.draft = {};
        opened = false;
      "
    >
      Отмена
    </button>
  </form>
</template>
<style lang="scss">
.address-form {
  padding: 24px;
  margin: 16px 0;
}
.input {
  margin-bottom: 14px;
}
</style>
