import { Alert, Button } from 'react-bootstrap';

export interface StatusAlertProps {
  message: string | null;
  title?: string;
  onRetry?: () => void;
  variant?: 'danger' | 'warning' | 'success' | 'info';
}

export function StatusAlert({ message, title, onRetry, variant = 'danger' }: StatusAlertProps) {
  if (!message) return null;

  return (
    <Alert variant={variant} className="my-3" show>
      {title && <Alert.Heading>{title}</Alert.Heading>}      
      <p className={onRetry ? '' : 'mb-0'}>
        {message}
      </p>
      {onRetry && (
        <Button variant={`outline-${variant}`} onClick={onRetry} size="sm">
          Попробовать снова
        </Button>
      )}
    </Alert>
  );
}
