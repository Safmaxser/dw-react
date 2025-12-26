import type { PropsWithChildren } from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { Banner } from '.';

export type MainProps = PropsWithChildren;

export function Main({ children }: MainProps) {
  return (
    <Container as="main">
      <Row>
        <Col>
          <Banner />
          {children}
        </Col>
      </Row>
    </Container>
  );
}
