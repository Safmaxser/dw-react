import { Table } from 'react-bootstrap';
import { formatPrice } from '../../utils';
import type { CartItemEnriched } from '../../models';
import { CartItemRow } from '.';

export interface CartTableProps {
  items: CartItemEnriched[];
  total: number;
}

export function CartTable({ items, total }: CartTableProps) {
  return (
    <Table bordered>
      <thead>
        <tr>
          <th scope="col">#</th>
          <th scope="col">Название</th>
          <th scope="col">Размер</th>
          <th scope="col">Кол-во</th>
          <th scope="col">Стоимость</th>
          <th scope="col">Итого</th>
          <th scope="col">Действия</th>
        </tr>
      </thead>
      <tbody>
        {items.map((item, index) => (
          <CartItemRow
            key={`${item.id}-${item.size}`}
            item={item}
            index={index}
          />
        ))}          
        <tr>
          <td colSpan={5} className="text-right">
            Общая стоимость
          </td>
          <td>{formatPrice(total)}</td>
          <td></td>
        </tr>
      </tbody>
    </Table>
  );
}
