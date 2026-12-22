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
import AppCounter from "@/common/components/AppCounter.vue";
import { price } from "@/price";
import { serialize } from "@/orders";
if (!cart.phone) cart.phone = profile.user?.phone || "";
function edit(index) {
  pizza.edit(index);
  router.push("/");
}
function closeOrder() {
  cart.done = false;
  router.push(profile.signed ? "/user/orders" : "/");
}
async function checkout() {
  if (cart.busy || !cart.pizzas.length) return;
  cart.busy = true;
  error.value = "";
  const address =
    cart.delivery === "pickup"
      ? null
      : cart.delivery === "new"
      ? cart.address
      : { id: cart.delivery };
  const order = {
    address,
    phone: cart.phone,
    userId: profile.user?.id,
    pizzas: cart.pizzas.map(serialize),
    misc: cart.misc,
  };
  try {
    await api.orders.create(order);
    cart.$reset();
    pizza.$reset();
    cart.done = true;
    await profile.refresh();
  } catch (e) {
    error.value = e.message;
  } finally {
    cart.busy = false;
  }
}
</script>
<template>
  <form class="layout-form" @submit.prevent="checkout">
    <main class="content cart">
      <div class="container">
        <h1 class="title title--big cart__title">Корзина</h1>
        <p role="alert">{{ error }}</p>
        <div v-if="!cart.pizzas.length" class="sheet cart__empty">
          В корзине нет ни одного товара
        </div>
        <template v-else>
          <ul class="cart-list sheet">
            <li
              v-for="(p, index) in cart.pizzas"
              :key="index"
              class="cart-list__item"
            >
              <div class="product cart-list__product">
                <img src="/img/product.svg" width="56" alt="" />
                <div class="product__text">
                  <h2>{{ p.name }}</h2>
                  <p>
                    {{ data.sizes.find((x) => x.id === p.sizeId).name }},
                    {{ data.dough.find((x) => x.id === p.doughId).name }} тесто
                  </p>
                  <p>
                    Соус: {{ data.sauces.find((x) => x.id === p.sauceId).name }}
                  </p>
                  <p>
                    {{
                      data.ingredients
                        .filter((x) => p.amounts[x.id])
                        .map((x) => x.name + " × " + p.amounts[x.id])
                        .join(", ")
                    }}
                  </p>
                </div>
              </div>
              <AppCounter
                :count="p.quantity"
                @change="cart.quantity(index, $event)"
              /><strong class="cart-list__price"
                >{{ price(p, data) * p.quantity }} ₽</strong
              >
              <button
                class="cart-list__edit"
                type="button"
                @click="edit(index)"
              >
                Изменить
              </button>
            </li>
          </ul>
          <ul class="additional-list cart__additional">
            <li
              v-for="x in data.misc"
              :key="x.id"
              class="additional-list__item sheet"
            >
              <img width="48" :src="'/api' + x.image" alt="" />
              <p>{{ x.name }} · {{ x.price }} ₽</p>
              <AppCounter
                :count="cart.extras[x.id]"
                @change="cart.extra(x.id, $event)"
              />
            </li>
          </ul>
          <div class="cart__form sheet delivery">
            <label
              >Получение заказа<select v-model="cart.delivery" class="select">
                <option value="pickup">Самовывоз</option>
                <option value="new">Новый адрес</option>
                <option
                  v-for="a in profile.addresses"
                  :key="a.id"
                  :value="a.id"
                >
                  {{ a.name }}
                </option>
              </select></label
            >
            <label class="input"
              >Телефон<input
                v-model.trim="cart.phone"
                type="tel"
                required
                minlength="7"
            /></label>
            <template v-if="cart.delivery === 'new'"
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
                  v-model.trim="cart.address[key]"
                  :required="
                    ['street', 'building'].includes(key)
                  " /></label></template
            ><template v-for="a in profile.addresses" :key="a.id"
              ><template v-if="cart.delivery === a.id"
                ><label
                  v-for="key in ['street', 'building', 'flat', 'comment']"
                  :key="key"
                  class="input"
                  ><input readonly :value="a[key]" /></label></template
            ></template>
          </div>
        </template>
      </div>
    </main>
    <section class="footer">
      <RouterLink class="button" to="/" @click="pizza.$reset()"
        >В конструктор</RouterLink
      >
      <div class="footer__price">Итого: {{ cart.total }} ₽</div>
      <button class="button" :disabled="cart.busy || !cart.pizzas.length">
        Оформить заказ
      </button>
    </section>
    <Transition name="fade"
      ><div v-if="cart.done" class="popup" role="dialog">
        <h2>Спасибо за заказ!</h2>
        <button type="button" class="button" @click="closeOrder">
          Отлично, я жду!</button
        ><button
          type="button"
          class="close"
          aria-label="Закрыть"
          @click="closeOrder"
        ></button></div
    ></Transition>
  </form>
</template>
<style lang="scss">
.delivery {
  display: flex;
  flex-wrap: wrap;
  gap: 18px;
  padding: 24px;
}
.delivery label {
  flex: 1;
  min-width: 160px;
}
</style>
