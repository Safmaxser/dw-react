import { Link } from 'react-router';
import { Container, Row, Col, Nav } from 'react-bootstrap';
import { CATALOG_ROUTE, ABOUT_ROUTE, CONTACTS_ROUTE } from '../../core';
import { PaymentSystems, Copyright, Contacts } from '.';
import { LinkItem } from '../entities';

const FOOTER_NAV_LINKS = [
  { path: ABOUT_ROUTE, title: 'О магазине' },
  { path: CATALOG_ROUTE, title: 'Каталог' },
  { path: CONTACTS_ROUTE, title: 'Контакты' },
];

export function Footer() {
  return (
    <Container as="footer" className="bg-light footer">
      <Row>
        <Col>
          <section>
            <h5>Информация</h5>
            <Nav as="ul" className="flex-column">
              {FOOTER_NAV_LINKS.map(({ path, title }) => (
                <LinkItem key={path} as={Link} to={path} title={title} />
              ))}
            </Nav>
          </section>
        </Col>        
        <Col>
          <PaymentSystems />
          <Copyright />
        </Col>
        <Col className="text-right">
          <Contacts />
        </Col>
      </Row>
    </Container>
  );
}
