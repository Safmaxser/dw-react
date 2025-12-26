export const formatPrice = (price: number) => {
  const priceWithSpaces = new Intl.NumberFormat('ru-RU').format(price);
  return `${priceWithSpaces} руб.`;
};
