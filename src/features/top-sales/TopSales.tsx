import { useEffect, useCallback } from 'react';
import { Row } from 'react-bootstrap';
import { useAppSelector, useAppDispatch } from '../../core';
import { CATALOG_ALERTS } from '../../core/constants';
import { fetchItems } from '.';
import { ShoeCard } from '../../components/entities';
import { SectionWrapper } from '../../components/layout';
import { StatusAlert, Preloader } from '../../components/ui';

export function TopSales() {
  const dispatch = useAppDispatch();
  const { items, isLoading, itemsError } = useAppSelector((state) => state.topSales);

  useEffect(() => {
    dispatch(fetchItems());
  }, [dispatch]);

  const handleRetry = useCallback(() => {
    dispatch(fetchItems());
  }, [dispatch]);

  return (    
    <SectionWrapper title="Хиты продаж!" className="top-sales">  
      {itemsError ? (
        <StatusAlert
          {...CATALOG_ALERTS.LOAD_ERROR}
          message={itemsError}
          onRetry={handleRetry}
        />
      ) : isLoading && items.length === 0 ? (
        <Preloader />
      ) : items.length > 0 ? (
        <Row>
          {items.map((item) => (
            <ShoeCard key={item.id} item={item} />
          ))}        
        </Row>
      ) : null}  
    </SectionWrapper>
  );
}
