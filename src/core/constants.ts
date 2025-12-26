export const CART_ALERTS = {
  PRICE_UPDATED: {
    variant: 'info' as const,
    title: 'Внимание!',
    message: 'Цены на некоторые товары в вашей корзине были обновлены в соответствии с текущим каталогом.'
  },
  SYNC_ERROR: {
    variant: 'warning' as const,
    title: 'Внимание!',
    message: 'Не удалось проверить актуальность цен. Возможно, данные устарели из-за проблем со связью.'
  },
  EMPTY_CART: {
    variant: 'info' as const,
    title: 'Корзина пуста!',
    message: 'В данный момент в корзине нет ни одного товара.'
  },
} as const;

export const CATALOG_ALERTS = {
  NOT_FOUND: {
    variant: 'info' as const,
    title: 'Ничего не найдено!',
    message: 'По вашему запросу товары не найдены. Попробуйте изменить критерии поиска.'
  },
  LOAD_MORE_ERROR: {
    variant: 'warning' as const,
    title: 'Не удалось загрузить дополнительные товары!'
  },
  LOAD_ERROR: {
    variant: 'danger' as const,
    title: 'Ошибка загрузки товаров!',
  },
  LOAD_CATEGORY_ERROR: {
    variant: 'danger' as const,
    title: 'Ошибка загрузки категорий!',
  },
  LOAD_PRODUCT_ERROR: {
    variant: 'danger' as const,
    title: 'Ошибка загрузки товара!',
  },  
} as const;

export const ORDER_ALERTS = {
  SUCCESS_ORDER: {
    variant: 'success' as const,
    title: 'Готово!',
    message: 'Заказ успешно оформлен!'
  },
  POST_ORDER_ERROR: {
    variant: 'danger' as const,
    title: 'Ошибка оформления заказа!'
  },
} as const;
