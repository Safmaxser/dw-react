import { Button, ButtonGroup } from 'react-bootstrap';

interface QuantityPickerProps {
  quantity: number;
  onIncrease: () => void;
  onDecrease: () => void;
}

export function QuantityPicker({ quantity, onIncrease, onDecrease }: QuantityPickerProps) {
  return (
    <p>
      Количество:
      <ButtonGroup as="span" size="sm" className="pl-2">
        <Button variant="secondary" onClick={onDecrease}>-</Button>
        <Button variant="outline-primary" disabled>{quantity}</Button>
        <Button variant="secondary" onClick={onIncrease}>+</Button>
      </ButtonGroup>
    </p>
  );
}
