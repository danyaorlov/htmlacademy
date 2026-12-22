import { defineStore } from "pinia";
import dough from "@/mocks/dough.json";
import sizes from "@/mocks/sizes.json";
import ingredients from "@/mocks/ingredients.json";
import sauces from "@/mocks/sauces.json";
import misc from "@/mocks/misc.json";
const data = { dough, sizes, ingredients, sauces, misc };
export const useData = defineStore("Data", { state: () => ({ ...data }) });
export const usePizza = defineStore("Pizza", {
  state: () => ({
    name: "",
    doughId: 1,
    sauceId: 1,
    sizeId: 2,
    amounts: {},
    editing: null,
  }),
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
});
export const useProfile = defineStore("Profile", {
  state: () => ({ user: null, addresses: [], orders: [], draft: {} }),
});
