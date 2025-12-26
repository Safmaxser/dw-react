import { useLocation, Link } from 'react-router';
import { Container, Row, Col, Navbar, Nav } from 'react-bootstrap';
import { HOME_ROUTE, CATALOG_ROUTE, ABOUT_ROUTE, CONTACTS_ROUTE } from '../../core/routes';
import headerLogo from '../../assets/images/header-logo.png';
import { HeaderControls } from './HeaderControls';
import { LinkItem } from '../entities';

const NAV_LINKS = [
  { path: HOME_ROUTE, title: 'Главная', end: true },
  { path: CATALOG_ROUTE, title: 'Каталог' },
  { path: ABOUT_ROUTE, title: 'О магазине' },
  { path: CONTACTS_ROUTE, title: 'Контакты' },
];

export function Header() {  
  const location = useLocation();
  
  return (
    <Container as="header">
      <Row>
        <Col>
          <Navbar bg="light" variant="light" expand="sm">
            <Navbar.Brand as={Link} to={HOME_ROUTE}>
              <img src={headerLogo} alt="Bosa Noga" />
            </Navbar.Brand>            
            <Navbar.Collapse id="navbarMain">              
              <Nav as="ul" className="mr-auto" activeKey={location.pathname}> 
                {NAV_LINKS.map(({ path, title, end }) => (
                  <LinkItem key={path} to={path} eventKey={path} end={end} title={title} />
                ))}
              </Nav>
              <HeaderControls />
            </Navbar.Collapse>
          </Navbar>
        </Col>
      </Row>
    </Container>
  );
}
