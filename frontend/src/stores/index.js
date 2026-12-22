import { defineStore } from "pinia";
import dough from "@/mocks/dough.json";
import sizes from "@/mocks/sizes.json";
import ingredients from "@/mocks/ingredients.json";
import sauces from "@/mocks/sauces.json";
import misc from "@/mocks/misc.json";
const data = { dough, sizes, ingredients, sauces, misc };
import { price } from "@/price";
export const useData = defineStore("Data", {
  state: () => ({ ...data }),
  getters: { available: (s) => s.ingredients.length > 0 },
  actions: {},
});
export const usePizza = defineStore("Pizza", {
  state: () => ({
    name: "",
    doughId: 1,
    sauceId: 1,
    sizeId: 2,
    amounts: {},
    editing: null,
  }),
  getters: { total: (s) => price(s, useData()) },
  actions: {
    change(id, n) {
      this.amounts[id] = Math.max(0, Math.min(n, 3));
    },
    edit(index) {
      const p = useCart().pizzas[index];
      this.$patch({
        name: p.name,
        doughId: p.doughId,
        sizeId: p.sizeId,
        sauceId: p.sauceId,
        editing: index,
      });
      this.amounts = { ...p.amounts };
    },
    finish() {
      const cart = useCart();
      const { name, sizeId, doughId, sauceId, amounts, editing } = this;
      const p = {
        name,
        sizeId,
        doughId,
        sauceId,
        amounts: { ...amounts },
        quantity: cart.pizzas[editing]?.quantity || 1,
      };
      if (editing === null) cart.pizzas.push(p);
      else cart.pizzas.splice(editing, 1, p);
      this.$reset();
    },
  },
});
export const useCart = defineStore("Cart", {
  state: () => ({
    pizzas: [],
    extras: {},
    phone: "",
    delivery: "pickup",
    address: { street: "", building: "", flat: "" },
    busy: false,
    done: false,
  }),
  getters: {
    total: (s) =>
      s.pizzas.reduce((sum, p) => sum + price(p, useData()) * p.quantity, 0) +
      useData().misc.reduce(
        (sum, x) => sum + (s.extras[x.id] || 0) * x.price,
        0,
      ),
    misc: (s) =>
      Object.entries(s.extras)
        .filter(([, n]) => n)
        .map(([id, quantity]) => ({ miscId: Number(id), quantity })),
  },
  actions: {
    quantity(index, n) {
      if (n) this.pizzas[index].quantity = n;
      else {
        this.pizzas.splice(index, 1);
        if (!this.pizzas.length) this.extras = {};
        const pizza = usePizza();
        if (pizza.editing === index) pizza.$reset();
        else if (pizza.editing > index) pizza.editing--;
      }
    },
    extra(id, n) {
      this.extras[id] = n;
    },
  },
});
export const useProfile = defineStore("Profile", {
  state: () => ({ user: null, addresses: [], orders: [], draft: {} }),
  getters: { signed: (s) => !!s.user },
  actions: {
    clear() {
      this.$reset();
    },
  },
});
