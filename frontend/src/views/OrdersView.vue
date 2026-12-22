<script setup>
import { useCart, useData, usePizza, useProfile } from "@/stores";
import { useRouter } from "vue-router";
const router = useRouter();
const cart = useCart(),
  data = useData(),
  pizza = usePizza(),
  profile = useProfile();
import { ref } from "vue";
const error = ref("");
import { api } from "@/services";
import { restore } from "@/orders";
import { price } from "@/price";
function repeat(order) {
  pizza.$reset();
  cart.pizzas.push(...order.orderPizzas.map(restore));
  for (const x of order.orderMisc)
    cart.extra(x.miscId, (cart.extras[x.miscId] || 0) + x.quantity);
  router.push("/cart");
}
async function remove(id) {
  try {
    await api.orders.remove(id);
    profile.orders = profile.orders.filter((o) => o.id !== id);
  } catch (e) {
    error.value = e.message;
  }
}
</script>
<template>
  <h1 class="title title--big">История заказов</h1>
  <p role="alert">{{ error }}</p>
  <p v-if="!profile.orders.length">Заказов пока нет</p>
  <section v-for="order in profile.orders" :key="order.id" class="order sheet">
    <h2>Заказ № {{ order.id }}</h2>
    <p v-for="(p, k) in order.orderPizzas" :key="k">
      {{ p.name }} × {{ p.quantity }} —
      {{ price(restore(p), data) * p.quantity }} ₽
    </p>
    <p v-for="x in order.orderMisc" :key="x.miscId">
      {{ data.misc.find((m) => m.id === x.miscId)?.name }} × {{ x.quantity }}
    </p>
    <p>
      {{
        order.orderAddress?.name || order.orderAddress?.street || "Самовывоз"
      }}
    </p>
    <button class="button" @click="repeat(order)">Повторить</button>
    <button class="button" @click="remove(order.id)">Удалить</button>
  </section>
</template>
<style lang="scss">
.order {
  padding: 24px;
  margin: 20px 0;
}
</style>
