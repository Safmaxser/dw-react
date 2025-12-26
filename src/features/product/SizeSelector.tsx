import type { ShoeSize } from '../../models';

interface SizeSelectorProps {
  sizes: ShoeSize[];
  selectedSize: string | null;
  onSelect: (size: string) => void;
}

export function SizeSelector({ sizes, selectedSize, onSelect }: SizeSelectorProps) {
  const handleSizeKeyDown = (event: React.KeyboardEvent, size: string) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onSelect(size);
    }
  };

  return (
    <p>
      Размеры в наличии:
      {sizes.map(({ size }) => (
        <span
          key={size}
          role="button"
          tabIndex={0}
          className={`catalog-item-size ml-1 ${selectedSize === size ? 'selected' : ''}`}
          onClick={() => onSelect(size)}
          onKeyDown={(event) => handleSizeKeyDown(event, size)}
        >
          {size}
        </span>
      ))}
    </p>
  );
}
