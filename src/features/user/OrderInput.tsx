import { Form } from 'react-bootstrap';
import type { ChangeEvent } from 'react';

interface OrderInputProps {
  label: string;
  name: string;
  type: 'tel' | 'text';
  placeholder: string;
  value: string;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
  required?: boolean;
}

export function OrderInput({
  label,
  name,
  type,
  placeholder,
  value,
  onChange,
  required = true,
}: OrderInputProps) {
  return (
    <Form.Group controlId={name}>
      <Form.Label>{label}</Form.Label>
      <Form.Control
        name={name}
        type={type}
        placeholder={placeholder}
        required={required}
        value={value}
        onChange={onChange}
      />
    </Form.Group>
  );
}
