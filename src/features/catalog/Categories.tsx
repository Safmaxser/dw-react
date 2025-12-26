import { useEffect, useCallback } from 'react';
import { Link } from 'react-router';
import { Nav } from 'react-bootstrap';
import { useAppSelector, useAppDispatch } from '../../core';
import { CATALOG_ALERTS } from '../../core/constants';
import { setCategory, fetchCategories, fetchItems } from '.';
import { LinkItem } from '../../components/entities';
import { StatusAlert, Preloader } from '../../components/ui';

export interface CategoriesProps {
  withSearch?: boolean;
}

export function Categories({ withSearch = false }: CategoriesProps) {
  const dispatch = useAppDispatch();
  const {
    categories,
    isCategoriesLoading,
    categoriesError,
    selectedCategoryId
  } = useAppSelector((state) => state.catalog);

  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]); 

  const handleSelect = useCallback((selectedKey: string | null) => {
    if (selectedKey !== null) {
      const categoryId = Number(selectedKey);
      dispatch(setCategory(categoryId));
      dispatch(fetchItems({
        clearItems: true,
        useSearch: withSearch,
      }));
    }
  }, [dispatch, withSearch]);

  const handleRetry = useCallback(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  return (
    <>
      {categoriesError ? (
        <StatusAlert
          {...CATALOG_ALERTS.LOAD_CATEGORY_ERROR}
          message={categoriesError}
          onRetry={handleRetry}
        />
      ) : isCategoriesLoading && categories.length === 0 ? (
        <Preloader />
      ) : categories.length > 0 ? (
        <Nav 
          as="ul" 
          className="catalog-categories justify-content-center"
          activeKey={selectedCategoryId}
          onSelect={handleSelect}
        >
          {categories.map(({ id, title }) => (
            <LinkItem key={id} as={Link} eventKey={id} title={title} />
          ))}   
        </Nav>
      ) : null}
    </>
  );
}
