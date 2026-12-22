<script setup>
import dough from "@/mocks/dough.json";
import sizes from "@/mocks/sizes.json";
import ingredients from "@/mocks/ingredients.json";
import sauces from "@/mocks/sauces.json";
import misc from "@/mocks/misc.json";
const data = { dough, sizes, ingredients, sauces, misc };
import { reactive } from "vue";
const pizza = reactive({
  name: "",
  doughId: 1,
  sizeId: 2,
  sauceId: 1,
  amounts: {},
});
const slug = (item) => item.image.split("/").pop().split(".")[0];
</script>
<template>
  <main class="content">
    <form @submit.prevent>
      <div class="content__wrapper">
        <h1 class="title title--big">Конструктор пиццы</h1>

        <div class="content__dough">
          <div class="sheet">
            <h2 class="title title--small sheet__title">Выберите тесто</h2>

            <div class="sheet__content dough">
              <label
                v-for="(item, index) in data.dough"
                :key="item.id"
                class="dough__input"
                :class="'dough__input--' + ['light', 'large'][index]"
                ><input
                  type="radio"
                  name="dough"
                  class="visually-hidden"
                  :value="item.id"
                  :checked="item.id === pizza.doughId"
                  @change="pizza.doughId = item.id"
                /><b>{{ item.name }}</b
                ><span>{{ item.description }}</span></label
              >
            </div>
          </div>
        </div>

        <div class="content__diameter">
          <div class="sheet">
            <h2 class="title title--small sheet__title">Выберите размер</h2>

            <div class="sheet__content diameter">
              <label
                v-for="(item, index) in data.sizes"
                :key="item.id"
                class="diameter__input"
                :class="'diameter__input--' + ['small', 'normal', 'big'][index]"
                ><input
                  type="radio"
                  name="size"
                  class="visually-hidden"
                  :value="item.id"
                  :checked="item.id === pizza.sizeId"
                  @change="pizza.sizeId = item.id"
                /><span>{{ item.name }}</span></label
              >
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

                <label
                  v-for="item in data.sauces"
                  :key="item.id"
                  class="radio ingredients__input"
                  ><input
                    type="radio"
                    name="sauce"
                    :value="item.id"
                    :checked="item.id === pizza.sauceId"
                    @change="pizza.sauceId = item.id"
                  /><span>{{ item.name }}</span></label
                >
              </div>

              <div class="ingredients__filling">
                <p>Начинка:</p>

                <ul class="ingredients__list">
                  <li
                    v-for="item in data.ingredients"
                    :key="item.id"
                    class="ingredients__item"
                  >
                    <span
                      :id="item.id"
                      class="filling"
                      :class="'filling--' + slug(item)"
                      :enabled="!(pizza.amounts[item.id] >= 3)"
                      >{{ item.name }}</span
                    >
                    <div class="counter counter--orange ingredients__counter">
                      <button
                        type="button"
                        aria-label="Меньше"
                        class="counter__button counter__button--minus"
                        :disabled="!(pizza.amounts[item.id] || 0)"
                        @click="
                          pizza.amounts[item.id] =
                            (pizza.amounts[item.id] || 0) - 1
                        "
                      ></button
                      ><input
                        readonly
                        class="counter__input"
                        :value="pizza.amounts[item.id] || 0"
                      /><button
                        type="button"
                        aria-label="Больше"
                        class="counter__button counter__button--plus"
                        :disabled="(pizza.amounts[item.id] || 0) >= 3"
                        @click="
                          pizza.amounts[item.id] =
                            (pizza.amounts[item.id] || 0) + 1
                        "
                      ></button>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        <div class="content__pizza">
          <label class="input">
            <span class="visually-hidden">Название пиццы</span>
            <input
              type="text"
              name="pizza_name"
              placeholder="Введите название пиццы"
            />
          </label>

          <div class="content__constructor">
            <div class="pizza pizza--foundation--big-tomato">
              <div class="pizza__wrapper">
                <div class="pizza__filling pizza__filling--ananas"></div>
                <div class="pizza__filling pizza__filling--bacon"></div>
                <div class="pizza__filling pizza__filling--cheddar"></div>
              </div>
            </div>
          </div>

          <div class="content__result">
            <p>Итого: 0 ₽</p>
            <button type="button" class="button" disabled>Готовьте!</button>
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
