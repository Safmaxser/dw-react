import { Catalog } from '../features/catalog';
import { TopSales } from '../features/top-sales';

export function HomePage() {
  return (
    <>
      <TopSales />
      <Catalog />
    </>
  );
}
