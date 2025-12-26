import { Outlet } from 'react-router';
import { Header, Main, Footer } from '../components/layout';

export function AppLayout() {
  return (
    <>
      <Header />
      <Main>
        <Outlet />
      </Main>
      <Footer />
    </>
  );
}
