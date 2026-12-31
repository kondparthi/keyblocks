import { createRoot, hydrateRoot } from 'react-dom/client';
import { createBrowserRouter, matchRoutes, Outlet, ScrollRestoration } from 'react-router';
import { RouterProvider } from 'react-router/dom';
import { PAGES } from './routes.js';
import Head from './components/Head.jsx';

const files = import.meta.glob('./pages/*.jsx');
const load = (name) => async () => ({ Component: (await files[`./pages/${name}.jsx`]()).default });

function Layout() {
  return (
    <>
      <Head />
      <Outlet />
      <ScrollRestoration />
    </>
  );
}

const routes = [
  {
    element: <Layout />,
    children: [
      ...Object.values(PAGES).map((page) => ({ path: page.path, lazy: load(page.component) })),
      { path: '*', lazy: load('NotFound') },
    ],
  },
];

const basename = import.meta.env.BASE_URL.replace(/\/$/, '') || '/';

async function start() {
  // Load the first page's code before React takes over its ready-made HTML
  const matches = matchRoutes(routes, window.location, basename) || [];
  await Promise.all(
    matches.filter((m) => m.route.lazy).map(async (m) => {
      Object.assign(m.route, await m.route.lazy(), { lazy: undefined });
    }),
  );
  const app = <RouterProvider router={createBrowserRouter(routes, { basename })} />;
  const root = document.getElementById('root');
  if (root.firstElementChild) hydrateRoot(root, app);
  else createRoot(root).render(app);
}

start();
