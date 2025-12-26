import { Row, Col } from 'react-bootstrap';
import type { ShoeDetails } from '../../models';
import { ProductControls, ProductImage, ProductInfoTable } from '.';

export interface ProductProps {
  item: ShoeDetails;
}

export function Product({ item }: ProductProps) {
  return (
    <>
      <h2 className="text-center">{item.title}</h2>
      <Row>
        <ProductImage item={item} />
        <Col xs={7}>
          <ProductInfoTable item={item} />
          <ProductControls item={item} />
        </Col>
      </Row>
    </>
  );
}
