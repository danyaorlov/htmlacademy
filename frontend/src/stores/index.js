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
});
export const useProfile = defineStore("Profile", {
  state: () => ({ user: null, addresses: [], orders: [], draft: {} }),
  getters: { signed: (s) => !!s.user },
});
