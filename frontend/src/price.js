export function price(p, data) {
  const find = (items, id) => items.find((x) => x.id === id);
  const base =
    find(data.dough, p.doughId)?.price + find(data.sauces, p.sauceId)?.price;
  const extras = data.ingredients.reduce(
    (sum, x) => sum + x.price * (p.amounts[x.id] || 0),
    0,
  );
  return (base + extras) * (find(data.sizes, p.sizeId)?.multiplier || 0) || 0;
}
