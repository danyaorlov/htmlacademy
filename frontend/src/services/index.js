import axios from "axios";
export const token = {
  get: () => localStorage.getItem("pizza-token"),
  save: (value) => localStorage.setItem("pizza-token", value),
  clear: () => localStorage.removeItem("pizza-token"),
};
class Http {
  async request(method, url, data) {
    try {
      const value = token.get();
      return (
        await axios({
          baseURL: "/api",
          method,
          url,
          data,
          timeout: 10000,
          headers: value ? { Authorization: "Bearer " + value } : {},
        })
      ).data;
    } catch (error) {
      throw new Error(
        error.response?.data?.error?.message ||
          "Сервер недоступен. Проверьте подключение.",
      );
    }
  }
}
class Resource extends Http {
  constructor(path) {
    super();
    this.path = path;
  }
  list() {
    return this.request("GET", this.path);
  }
  get(id) {
    return this.request("GET", this.path + "/" + id);
  }
  create(data) {
    return this.request("POST", this.path, data);
  }
  update(id, data) {
    return this.request("PUT", this.path + "/" + id, data);
  }
  remove(id) {
    return this.request("DELETE", this.path + "/" + id);
  }
}
class Addresses extends Resource {
  constructor() {
    super("/addresses");
  }
}
class Orders extends Resource {
  constructor() {
    super("/orders");
  }
}
class Dough extends Resource {
  constructor() {
    super("/dough");
  }
}
class Sizes extends Resource {
  constructor() {
    super("/sizes");
  }
}
class Ingredients extends Resource {
  constructor() {
    super("/ingredients");
  }
}
class Sauces extends Resource {
  constructor() {
    super("/sauces");
  }
}
class Misc extends Resource {
  constructor() {
    super("/misc");
  }
}
export const api = {
  addresses: new Addresses(),
  orders: new Orders(),
  dough: new Dough(),
  sizes: new Sizes(),
  ingredients: new Ingredients(),
  sauces: new Sauces(),
  misc: new Misc(),
};
class Auth extends Http {
  login(credentials) {
    return this.request("POST", "/login", credentials);
  }
  me() {
    return this.request("GET", "/whoAmI");
  }
  logout() {
    return this.request("DELETE", "/logout");
  }
}
export const session = new Auth();
