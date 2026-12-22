export function serialize({
  amounts,
  name,
  sizeId,
  doughId,
  sauceId,
  quantity,
}) {
  return {
    name,
    sizeId,
    doughId,
    sauceId,
    quantity,
    ingredients: Object.entries(amounts)
      .filter(([, n]) => n > 0)
      .map(([id, quantity]) => ({ ingredientId: Number(id), quantity })),
  };
}
export function restore({
  ingredients,
  name,
  sizeId,
  doughId,
  sauceId,
  quantity,
}) {
  return {
    name,
    sizeId,
    doughId,
    sauceId,
    quantity,
    amounts: Object.fromEntries(
      ingredients.map((x) => [x.ingredientId, x.quantity]),
    ),
  };
}
