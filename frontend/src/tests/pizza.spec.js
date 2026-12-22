import { describe, it, expect, beforeEach } from "vitest";
import { mount } from "@vue/test-utils";
import { createPinia, setActivePinia } from "pinia";
import { usePizza, useCart, useData } from "@/stores";
import { price } from "@/price";
import { serialize, restore } from "@/orders";
import AppCounter from "@/common/components/AppCounter.vue";
import HomeView from "@/views/HomeView.vue";
import { createRouter, createMemoryHistory } from "vue-router";
beforeEach(() => {
  setActivePinia(createPinia());
  useData().$patch({
    dough: [{ id: 1, price: 300 }],
    sizes: [{ id: 2, multiplier: 2 }],
    sauces: [{ id: 1, price: 50 }],
    ingredients: [{ id: 1, price: 33, image: "mushrooms.svg" }],
  });
});
describe("Расчёты", () => {
  it("учитывает размер и двойную начинку", () => {
    expect(price({ ...usePizza().$state, amounts: { 1: 2 } }, useData())).toBe(
      832,
    );
  });
  it("преобразует заказ без нулевых ингредиентов", () => {
    const p = { ...usePizza().$state, amounts: { 1: 1, 2: 0 }, quantity: 1 };
    expect(restore(serialize(p)).amounts).toEqual({ 1: 1 });
  });
});
describe("Pinia", () => {
  it("ограничивает количество", () => {
    const p = usePizza();
    p.change(1, 4);
    expect(p.amounts[1]).toBe(3);
    p.change(1, -1);
    expect(p.amounts[1]).toBe(0);
  });
  it("редактирует без дубликата", () => {
    const p = usePizza();
    p.change(1, 1);
    p.finish();
    p.edit(0);
    p.change(1, 2);
    p.finish();
    expect(useCart().pizzas).toHaveLength(1);
    expect(useCart().total).toBe(832);
  });
});
it("блокирует плюс на пределе", async () => {
  const w = mount(AppCounter, { props: { count: 3, max: 3 } });
  const buttons = w.findAll("button");
  expect(buttons[1].element.disabled).toBe(true);
  await buttons[0].trigger("click");
  expect(w.emitted("change")).toEqual([[2]]);
});
it("добавляет пиццу через форму", async () => {
  const router = createRouter({
    history: createMemoryHistory(),
    routes: [
      { path: "/", component: HomeView },
      { path: "/cart", component: HomeView },
    ],
  });
  const w = mount(HomeView, { global: { plugins: [router] } });
  await w.get("input[name=pizza_name]").setValue("Грибная");
  await w.get(".counter__button--plus").trigger("click");
  await w.get("form").trigger("submit");
  expect(useCart().total).toBe(766);
});
