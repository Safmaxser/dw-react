import type { ElementType } from 'react';
import { Nav } from 'react-bootstrap';
import { type To, NavLink } from 'react-router';

export interface LinkItemProps {
  title: string;
  as?: ElementType;
  to?: To;  
  end?: boolean;
  eventKey?: string | number;      
}

export function LinkItem({
  as = NavLink,
  to = '#',
  end = false,
  eventKey,
  title
}: LinkItemProps) {
  return (
    <Nav.Item as="li">
      <Nav.Link
        as={as}
        to={to}
        eventKey={eventKey}
        end={as === NavLink ? end : undefined}
      >
        {title}
      </Nav.Link>
    </Nav.Item>
  );
}
