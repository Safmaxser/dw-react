import { Table } from 'react-bootstrap';
import type { ShoeDetails } from '../../models';

export interface ProductInfoTableProps {
  item: ShoeDetails;
}

export function ProductInfoTable({ item }: ProductInfoTableProps) {
  const rows = [
    { label: 'Артикул', value: item.sku },
    { label: 'Производитель', value: item.manufacturer },
    { label: 'Цвет', value: item.color },
    { label: 'Материалы', value: item.material },
    { label: 'Сезон', value: item.season },
    { label: 'Повод', value: item.reason },
  ];

  return (
    <Table bordered>
      <tbody>
        {rows.map(({ label, value }) => (
          <tr key={label}>
            <td>{label}</td>
            <td>{value}</td>
          </tr>
        ))}
      </tbody>
    </Table>
  );
}
