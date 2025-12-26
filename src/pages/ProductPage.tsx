import { useEffect, useCallback } from 'react';
import { useParams } from 'react-router';
import { useAppDispatch, useAppSelector } from '../core';
import { CATALOG_ALERTS } from '../core/constants'
import { fetchItemById, Product } from '../features/product';
import { SectionWrapper } from '../components/layout';
import { StatusAlert, Preloader } from '../components/ui';

export function ProductPage() {
  const { id } = useParams<{ id: string }>();
  const dispatch = useAppDispatch();
  const { item, isLoading, itemError } = useAppSelector(state => state.product);  

  const handleRetry = useCallback(() => {
    const numericId = Number(id);
    if (!isNaN(numericId)) {
      dispatch(fetchItemById(numericId));
    }
  }, [dispatch, id]);

  useEffect(() => {
    handleRetry();
  }, [handleRetry]);  

  return (
    <SectionWrapper className="catalog-item">
      {itemError ? (
        <StatusAlert
          {...CATALOG_ALERTS.LOAD_PRODUCT_ERROR}
          message={itemError}
          onRetry={handleRetry}
        />
      ) : isLoading ? (
        <Preloader />
      ) : item ? (
        <Product item={item} />
      ) : null}
    </SectionWrapper>
  );
}
