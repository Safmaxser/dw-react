import { useState } from 'react';
import { useNavigate } from 'react-router';
import { Button } from 'react-bootstrap';
import { useAppDispatch, CART_ROUTE } from '../../core';
import type { ShoeDetails } from '../../models';
import { addToCart } from '../cart';
import { QuantityPicker, SizeSelector } from '.';

export interface ProductControlsProps {
  item: ShoeDetails;
}

export function ProductControls({ item }: ProductControlsProps) {
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [quantity, setQuantity] = useState<number>(1);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const availableSizes = item.sizes.filter((size) => size.available);

  const handleAddToCart = () => {
    if (selectedSize) {
      dispatch(addToCart({
        id: item.id,
        title: item.title,
        size: selectedSize,
        price: item.price,
        quantity,
      }));
      navigate(CART_ROUTE);
    }
  };

  return (
    <>
      {availableSizes.length > 0 && (  
        <>
          <div className="text-center">
            <SizeSelector
              sizes={availableSizes}
              selectedSize={selectedSize} 
              onSelect={setSelectedSize} 
            />
            <QuantityPicker
              quantity={quantity}
              onIncrease={() => setQuantity(q => Math.min(10, q + 1))}
              onDecrease={() => setQuantity(q => Math.max(1, q - 1))}
            />
          </div>
          <Button
            variant="danger"
            block
            size="lg"
            disabled={!selectedSize}
            onClick={handleAddToCart}
          >
            В корзину
          </Button>
        </>
      )}
    </>
  );
}
