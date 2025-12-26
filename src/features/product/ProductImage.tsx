import { useState } from 'react';
import { Col } from 'react-bootstrap';
import classNames from 'classnames';
import type { ShoeDetails } from '../../models';
import { Skeleton } from '../../components/ui';

export interface ProductImageProps {
  item: ShoeDetails;
}

export function ProductImage({ item }: ProductImageProps) {
  const [imageLoaded, setImageLoaded] = useState(false);

  const handleImageLoad = () => {
    setImageLoaded(true);
  };

  const imgClasses = classNames('img-fluid', {
    'd-none': !imageLoaded,
  });

  return (
    <Col xs={5}>
      {!imageLoaded && <Skeleton className="img-product" />}   
      <img 
        src={item.images?.[0]}
        className={imgClasses}
        alt={item.title}
        onLoad={handleImageLoad}
      />
    </Col>
  );
}
