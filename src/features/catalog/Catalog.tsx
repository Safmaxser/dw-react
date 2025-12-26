import { useEffect, useCallback } from 'react';
import { useAppSelector, useAppDispatch } from '../../core';
import { CATALOG_ALERTS } from '../../core/constants';
import { fetchItems, CatalogSearch, Categories, CatalogList, shoesSelectors } from '.';
import { SectionWrapper } from '../../components/layout';
import { StatusAlert, Preloader } from '../../components/ui';

export interface CatalogProps {
  withSearch?: boolean;
}

export function Catalog({ withSearch = false }: CatalogProps) {
  const dispatch = useAppDispatch();
  const items = useAppSelector(shoesSelectors.selectAll);
  const { isLoading, itemsError } = useAppSelector((state) => state.catalog);

  const handleRetry = useCallback(() => {
    dispatch(fetchItems({
      clearItems: true,
      useSearch: withSearch,
    }));
  }, [dispatch, withSearch]);

  useEffect(() => {
    handleRetry();
  }, [handleRetry]);  

  return (
    <SectionWrapper title="Каталог" className="catalog">
      {itemsError && items.length === 0 ? (
        <StatusAlert
          {...CATALOG_ALERTS.LOAD_ERROR}
          message={itemsError}
          onRetry={handleRetry}
        />
      ) : isLoading ? (
        <Preloader />
      ) : (        
        <>
          {withSearch && <CatalogSearch />}    
          <Categories withSearch={withSearch} />
          <CatalogList withSearch={withSearch} />
        </>
      )}
    </SectionWrapper>
  );
}
