import { CART_ALERTS } from '../../core/constants';
import { CartTable, useCartSync } from '.';
import { SectionWrapper } from '../../components/layout';
import { Preloader, StatusAlert } from '../../components/ui';

export function Cart() {
  const { 
    enrichedItems, 
    totalAmount, 
    isLoading, 
    freshError, 
    isEmpty 
  } = useCartSync();

  return (
    <SectionWrapper title="Корзина" className="cart">
      {isEmpty ? (
        <StatusAlert {...CART_ALERTS.EMPTY_CART} />
      ) : isLoading && enrichedItems.length === 0 && !freshError ? (
        <Preloader />
      ) : (
        <>
          <CartTable items={enrichedItems} total={totalAmount}/>
          {enrichedItems.some(i => i.isPriceChanged) && (
            <StatusAlert {...CART_ALERTS.PRICE_UPDATED} />
          )}
          {freshError && (
            <StatusAlert {...CART_ALERTS.SYNC_ERROR} />
          )}
        </>
      )}
    </SectionWrapper>
  );
}
