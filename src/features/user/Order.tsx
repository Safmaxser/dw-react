import { useEffect } from 'react'
import { useAppDispatch, useAppSelector } from '../../core';
import { ORDER_ALERTS } from '../../core/constants';
import { resetOrderFlags } from '../cart/cartSlice';
import { SectionWrapper } from '../../components/layout';
import { Preloader, StatusAlert } from '../../components/ui';
import { OrderForm } from '.';

export function Order() {
  const dispatch = useAppDispatch();
  const { items, orderSuccess, isOrderLoading, orderError } = useAppSelector((state) => state.cart);

  const shouldShow = orderSuccess || items.length > 0 || isOrderLoading || orderError;

  useEffect(() => {
    return () => {
      dispatch(resetOrderFlags());
    };
  }, [dispatch]);

  return (
    <>
      {shouldShow && (
        <SectionWrapper title="Оформить заказ" className="order">
          {orderSuccess ? (
            <StatusAlert {...ORDER_ALERTS.SUCCESS_ORDER}/>
          ) : (
            <>
              <OrderForm />
              {isOrderLoading && (
                <Preloader />
              )}      
              {orderError && (
                <StatusAlert {...ORDER_ALERTS.POST_ORDER_ERROR} message={orderError} />
              )}
            </>
          )}
        </SectionWrapper>
      )}      
    </>
  );
}
