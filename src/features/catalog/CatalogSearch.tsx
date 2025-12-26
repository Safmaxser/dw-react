import type { FormEvent } from 'react';
import { Form, FormControl } from 'react-bootstrap';
import { useAppSelector, useAppDispatch } from '../../core';
import { fetchItems, setSearchQuery } from './catalogSlice';

export function CatalogSearch() {
  const dispatch = useAppDispatch();
  const { searchQuery } = useAppSelector((state) => state.catalog);

  const handleSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault(); 
    const formData = new FormData(event.currentTarget);
    const searchValue = formData.get('search')?.toString() || '';  
    dispatch(setSearchQuery(searchValue));
    dispatch(fetchItems({
      clearItems: true,
      useSearch: true,
    }));
  }

  return (
    <Form className="catalog-search-form form-inline" onSubmit={handleSearch}>
      <FormControl 
        name="search" 
        type="text" 
        className="form-control" 
        placeholder="Поиск" 
        defaultValue={searchQuery}
      />
    </Form>
  );
}
