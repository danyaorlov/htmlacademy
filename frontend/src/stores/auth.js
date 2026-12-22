import { defineStore } from "pinia";
import { session, token } from "@/services";
import { useProfile, useCart, usePizza } from "./index";
export const useAuth = defineStore("auth", {
  state: () => ({ checked: false }),
  actions: {
    async restore() {
      try {
        if (token.get()) {
          const profile = useProfile();
          profile.user = await session.me();
          await profile.refresh();
        }
      } catch (e) {
        this.clear();
        throw e;
      } finally {
        this.checked = true;
      }
    },
    async login(credentials) {
      const result = await session.login(credentials);
      token.save(result.token);
      await this.restore();
    },
    clear() {
      token.clear();
      useProfile().clear();
      useCart().$reset();
      usePizza().$reset();
    },
    async logout() {
      try {
        await session.logout();
      } finally {
        this.clear();
      }
    },
  },
});
