import { useState } from 'react';
import { Link } from 'react-router';
import { Col, Card, Button } from 'react-bootstrap';
import classNames from 'classnames';
import { catalogIdRoute } from '../../core';
import type { Shoe } from '../../models';
import { formatPrice } from '../../utils';
import { Skeleton } from '../ui';

export interface ShoeCardProps {
  item: Shoe;
}

export function ShoeCard({ item }: ShoeCardProps) {
  const [imageLoaded, setImageLoaded] = useState(false);

  const handleImageLoad = () => {
    setImageLoaded(true);
  };

  const imgClasses = classNames('img-fluid', {
    'd-none': !imageLoaded,
  });

  return (
    <Col xs={4}>
      <Card className="catalog-item-card">
        {!imageLoaded && <Skeleton className="card-img-top" />}   
        <Card.Img 
          variant="top" 
          src={item.images?.[0]}
          alt={item.title}
          className={imgClasses}
          onLoad={handleImageLoad}
        />         
        <Card.Body>
          <Card.Text>{item.title}</Card.Text>
          <Card.Text>{formatPrice(item.price)}</Card.Text>
          <Button 
            as={Link} 
            variant="outline-primary"
            to={catalogIdRoute(String(item.id))}            
          >
            Заказать
          </Button>
        </Card.Body>
      </Card>
    </Col>
  );
}
