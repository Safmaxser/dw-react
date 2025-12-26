import { useState, useEffect, type FormEvent, type ChangeEvent } from 'react'
import { Form, Button, Card } from 'react-bootstrap';
import { useDebounce } from 'use-debounce';
import { useAppDispatch, useAppSelector } from '../../core';
import type { OrderOwner } from '../../models';
import { submitOrder } from '../cart/cartSlice';
import { resetUserData, setUserData } from '.';
import { OrderInput } from '.';

const ORDER_FIELDS = [
  { name: 'phone', label: 'Телефон', type: 'tel', placeholder: 'Ваш телефон' },
  { name: 'address', label: 'Адрес доставки', type: 'text', placeholder: 'Адрес доставки' },
] as const;

export function OrderForm() {
  const dispatch = useAppDispatch();
  const ownerFromRedux = useAppSelector((state) => state.user);
  const [owner, setOwner] = useState<OrderOwner>(ownerFromRedux);
  const [agreement, setAgreement] = useState(false);
  const [debouncedOwner] = useDebounce(owner, 500);
  const { orderSuccess, isOrderLoading } = useAppSelector((state) => state.cart);

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setOwner((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const resultAction = await dispatch(submitOrder(owner));
    if (submitOrder.fulfilled.match(resultAction)) {
      dispatch(resetUserData());
    }
  };

  useEffect(() => {
    dispatch(setUserData(debouncedOwner));
  }, [debouncedOwner, dispatch]);

  return (
    <Card style={{ maxWidth: '30rem', margin: '0 auto' }}>
      <Form className="card-body" onSubmit={handleSubmit}>
        <fieldset disabled={isOrderLoading || orderSuccess}>
          {ORDER_FIELDS.map((field) => (
            <OrderInput
              key={field.name}
              {...field}
              value={owner[field.name]}
              onChange={handleChange}
            />
          ))}
          <Form.Group controlId="agreement">
            <Form.Check 
              type="checkbox" 
              label="Согласен с правилами доставки"
              checked={agreement}
              onChange={(event) => setAgreement(event.target.checked)}
              required
            />
          </Form.Group>
          <Button
            variant="outline-secondary"
            type="submit"
            disabled={!agreement || !owner.phone || !owner.address}
          >
            Оформить
          </Button>
        </fieldset>
      </Form>        
    </Card>
  );
}
