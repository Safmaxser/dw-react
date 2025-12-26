import { Row, Button } from 'react-bootstrap';
import { useAppSelector, useAppDispatch } from '../../core';
import { CATALOG_ALERTS } from '../../core/constants';
import { fetchItems, shoesSelectors } from '.';
import { ShoeCard } from '../../components/entities';
import { StatusAlert, Preloader } from '../../components/ui';

export interface CatalogListProps {
  withSearch?: boolean;
}

export function CatalogList({ withSearch = false }: CatalogListProps) {
  const dispatch = useAppDispatch();
  const items = useAppSelector(shoesSelectors.selectAll);
  const { isMoreLoading, itemsError, hasMore } = useAppSelector((state) => state.catalog);

  const handleLoadMore = () => {
    dispatch(fetchItems({
      clearItems: false,
      useSearch: withSearch,
    }));
  }

  return (
    <>
      {items.length === 0 ? (
        <StatusAlert {...CATALOG_ALERTS.NOT_FOUND}/>
      ) : (
        <>
          <Row>
            {items.map((item) => (
              <ShoeCard key={item.id} item={item} />
            ))}        
          </Row>
          {itemsError && items.length > 0 && (
            <StatusAlert {...CATALOG_ALERTS.LOAD_MORE_ERROR} message={itemsError} />
          )}
          {isMoreLoading ? (
            <Preloader/>
          ) : (
            <>
              {hasMore && (
                <div className="text-center">
                  <Button variant="outline-primary" onClick={handleLoadMore}>
                    Загрузить ещё
                  </Button>
                </div>
              )} 
            </> 
          )}            
        </>
      )}
    </>
  );
}
