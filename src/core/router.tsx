import { createBrowserRouter, type RouteObject } from 'react-router';
import { HomePage, CatalogPage, AboutPage, ContactsPage, ProductPage, CartPage, NotFoundPage } from '../pages';
import { AppLayout, HOME_ROUTE, CATALOG_ROUTE, ABOUT_ROUTE, CONTACTS_ROUTE, CATALOG_ID_ROUTE, CART_ROUTE, NOT_FOUND_ROUTE } from '.';

const routes: RouteObject[] = [
  {
    path: "/",
    element: <AppLayout />,
    children: [
      {
        path: HOME_ROUTE,
        index: true,
        element: <HomePage />,
      },
      {
        path: CATALOG_ROUTE,
        children: [
          {
            index: true,
            element: <CatalogPage />,
          },
          {
            path: CATALOG_ID_ROUTE,
            element: <ProductPage />,
            errorElement: <NotFoundPage />,
            loader: ({ params }) => {
              if (!/^\d+$/.test(params.id || '')) {
                throw new Response("Not Found", { status: 404 });
              }
              return null;
            },
          },
        ],
      },
      {
        path: ABOUT_ROUTE,
        element: <AboutPage />,
      },
      {
        path: CONTACTS_ROUTE,
        element: <ContactsPage />,
      },
      {
        path: CART_ROUTE,
        element: <CartPage />,
      },
      {
        path: NOT_FOUND_ROUTE,
        element: <NotFoundPage />,
      }
    ]
  }
];

export const router = createBrowserRouter(routes);
