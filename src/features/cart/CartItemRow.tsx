import { memo } from 'react';
import { Link } from 'react-router';
import { Button } from 'react-bootstrap';
import { useAppDispatch, catalogIdRoute } from '../../core';
import { formatPrice } from '../../utils';
import { removeFromCart } from './cartSlice';
import type { CartItemEnriched } from '../../models';

export interface CartItemRowProps {
  item: CartItemEnriched;
  index: number;
}

export const CartItemRow = memo(({ item, index }: CartItemRowProps) => {
  const dispatch = useAppDispatch();

  const handleRemove = (id: number, size: string) => {
    dispatch(removeFromCart({ id, size }));
  };

  return (
    <tr>
      <td scope="row">{index + 1}</td>
      <td>
        <Link to={catalogIdRoute(String(item.id))}>{item.title}</Link>
      </td>
      <td>{item.size}</td>
      <td>{item.quantity}</td>
      <td>
        {item.isPriceChanged && (
          <div className="small text-muted" style={{ textDecoration: 'line-through' }}>
            {formatPrice(item.price)}
          </div>
        )}
        <div className={item.isPriceChanged ? 'text-danger font-weight-bold' : ''}>
          {formatPrice(item.currentPrice)}
          {item.isPriceChanged && (
            <span className="ml-1" title="Цена обновилась">⚠️</span>
          )}
        </div>
      </td>
      <td>{formatPrice(item.currentPrice * item.quantity)}</td>
      <td>
        <Button
          variant="outline-danger"
          size="sm"
          onClick={() => handleRemove(item.id, item.size)}
        >
          Удалить
        </Button>
      </td>
    </tr>
  );
});
