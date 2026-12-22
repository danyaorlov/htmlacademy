<script setup>
import dough from "@/mocks/dough.json";
import sizes from "@/mocks/sizes.json";
import ingredients from "@/mocks/ingredients.json";
import sauces from "@/mocks/sauces.json";
import misc from "@/mocks/misc.json";
const data = { dough, sizes, ingredients, sauces, misc };
import { reactive, computed } from "vue";
const pizza = reactive({
  name: "",
  doughId: 1,
  sizeId: 2,
  sauceId: 1,
  amounts: {},
});
import DoughPicker from "@/modules/constructor/DoughPicker.vue";
import DiameterPicker from "@/modules/constructor/DiameterPicker.vue";
import SaucePicker from "@/modules/constructor/SaucePicker.vue";
import PizzaToppings from "@/modules/constructor/PizzaToppings.vue";
import PizzaPreview from "@/modules/constructor/PizzaPreview.vue";
const selected = computed(() =>
  data.ingredients.filter((x) => pizza.amounts[x.id]),
);
function add(id) {
  if (data.ingredients.some((x) => x.id === id))
    change(id, (pizza.amounts[id] || 0) + 1);
}
function change(id, n) {
  pizza.amounts[id] = Math.min(3, Math.max(0, n));
}
const total = computed(
  () =>
    (data.dough.find((x) => x.id === pizza.doughId).price +
      data.sauces.find((x) => x.id === pizza.sauceId).price +
      selected.value.reduce(
        (sum, x) => sum + x.price * pizza.amounts[x.id],
        0,
      )) *
    data.sizes.find((x) => x.id === pizza.sizeId).multiplier,
);
function finish() {
  window.alert(pizza.name + " — " + total.value + " ₽");
}
</script>
<template>
  <main class="content">
    <form @submit.prevent="pizza.name && selected.length && finish()">
      <div class="content__wrapper">
        <h1 class="title title--big">Конструктор пиццы</h1>

        <div class="content__dough">
          <div class="sheet">
            <h2 class="title title--small sheet__title">Выберите тесто</h2>

            <div class="sheet__content dough">
              <DoughPicker
                :items="data.dough"
                :selected="pizza.doughId"
                @choose="pizza.doughId = $event"
              />
            </div>
          </div>
        </div>

        <div class="content__diameter">
          <div class="sheet">
            <h2 class="title title--small sheet__title">Выберите размер</h2>

            <div class="sheet__content diameter">
              <DiameterPicker
                :items="data.sizes"
                :selected="pizza.sizeId"
                @choose="pizza.sizeId = $event"
              />
            </div>
          </div>
        </div>

        <div class="content__ingredients">
          <div class="sheet">
            <h2 class="title title--small sheet__title">
              Выберите ингредиенты
            </h2>

            <div class="sheet__content ingredients">
              <div class="ingredients__sauce">
                <p>Основной соус:</p>

                <SaucePicker
                  :items="data.sauces"
                  :selected="pizza.sauceId"
                  @choose="pizza.sauceId = $event"
                />
              </div>

              <div class="ingredients__filling">
                <p>Начинка:</p>

                <PizzaToppings
                  :items="data.ingredients"
                  :amounts="pizza.amounts"
                  @change="change"
                />
              </div>
            </div>
          </div>
        </div>

        <div class="content__pizza">
          <label class="input">
            <span class="visually-hidden">Название пиццы</span>
            <input
              v-model.trim="pizza.name"
              type="text"
              name="pizza_name"
              placeholder="Введите название пиццы"
            />
          </label>

          <div class="content__constructor">
            <PizzaPreview :pizza="pizza" :selected="selected" @add="add" />
          </div>
          <div class="content__result">
            <p>Итого: {{ total }} ₽</p>
            <button
              type="submit"
              class="button"
              :disabled="!pizza.name || !selected.length"
            >
              Готовьте!
            </button>
          </div>
        </div>
      </div>
    </form>
  </main>
</template>
<style lang="scss">
@use "@/assets/scss/blocks/pizza.scss";
@use "@/assets/scss/blocks/ingredients.scss";
@use "@/assets/scss/blocks/dough.scss";
@use "@/assets/scss/blocks/diameter.scss";
@use "@/assets/scss/blocks/filling.scss";
@use "@/assets/scss/layout/content.scss";
@use "@/assets/scss/blocks/button.scss";
@use "@/assets/scss/blocks/counter.scss";
@use "@/assets/scss/blocks/title.scss";
@use "@/assets/scss/blocks/input.scss";
@use "@/assets/scss/blocks/radio.scss";
@use "@/assets/scss/blocks/close.scss";
@use "@/assets/scss/blocks/select.scss";
@use "@/assets/scss/blocks/icon.scss";
@use "@/assets/scss/layout/sheet.scss";
@use "@/assets/scss/layout/container.scss";
</style>
