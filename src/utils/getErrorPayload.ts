import type { SerializedError } from '@reduxjs/toolkit';

export const getErrorPayload = (action: { payload?: unknown; error?: SerializedError }): string => {
  if (typeof action.payload === 'string') {
    return action.payload;
  }
  
  if (action.error) {
    if (action.error.name === 'AxiosError') {
      switch (action.error.code) {
        case 'ERR_NETWORK':          
          return 'Ошибка сети. Проверьте интернет-соединение.';
        case 'ERR_BAD_REQUEST':          
          return 'Данные не найдены или запрос составлен неверно.';
        case 'ERR_BAD_RESPONSE':          
          return 'Ошибка на стороне сервера. Пожалуйста, попробуйте позже.';
        case 'ETIMEDOUT':
        case 'ECONNABORTED':          
          return 'Превышено время ожидания ответа от сервера.';
        default:
          return action.error.message || 'Ошибка связи с сервером.';
      }
    }
    
    if (action.error.message) {
      return action.error.message;
    }
  }
  
  return 'Произошла непредвиденная ошибка. Пожалуйста, обновите страницу.';
};
