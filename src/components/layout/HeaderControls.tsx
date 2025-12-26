import { useState, type FormEvent  } from 'react';
import { useNavigate, Link } from 'react-router';
import { Form, FormControl } from 'react-bootstrap';
import classNames from 'classnames';
import { useAppSelector, useAppDispatch, CATALOG_ROUTE, CART_ROUTE } from '../../core';
import { fetchItems, setSearchQuery } from '../../features/catalog';
import { selectCartTotalQuantity } from '../../features/cart';

export function HeaderControls() {
  const [isSearchVisible, setIsSearchVisible] = useState(false);
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const totalQuantity = useAppSelector(selectCartTotalQuantity);

  const toggleSearch = () => setIsSearchVisible((prev) => !prev);

  const searchFormClass = classNames('header-controls-search-form form-inline', {
    'invisible': !isSearchVisible,
  });

  const handleSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const searchValue = formData.get('search')?.toString().trim() || '';
    if (searchValue !== '') {
      dispatch(setSearchQuery(searchValue));
      dispatch(fetchItems({
        clearItems: true,
        useSearch: true
      }));
      navigate(CATALOG_ROUTE);
    }
    setIsSearchVisible(false);
    event.currentTarget.reset();
  }

  return (
    <div>
      <div className="header-controls-pics">
        <div
          role="button"
          tabIndex={0}
          className="header-controls-pic header-controls-search"
          onClick={toggleSearch}
          onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && toggleSearch()}
        />
        <Link to={CART_ROUTE} className="header-controls-pic header-controls-cart">
          {totalQuantity > 0 && (
            <div className="header-controls-cart-full">{totalQuantity}</div>
          )}
          <div className="header-controls-cart-menu" />
        </Link>
      </div>
      <Form className={searchFormClass} onSubmit={handleSearch}>
        <FormControl name="search" type="text" placeholder="Поиск" />
      </Form>
    </div>
  );
}
