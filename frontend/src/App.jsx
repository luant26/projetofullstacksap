import React from 'react';
import './App.css';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';

import TableUser from './pages/TableUser/TableUser';
import FormUser from './pages/FormUser/FormUser';
import TableItem from './pages/TableItem/TableItem';
import FormItem from './pages/FormItem/FormItem';
import Home from './pages/Home/Home';

function App() {
  const rotas = createBrowserRouter([
    {
      path: '/',
      element: <Home />,
    },
    {
      path: '/tabela/pn',
      element: <TableUser />,
    },
    {
      path: '/adicionar/pn',
      element: <FormUser />,
    },
    {
      path: '/tabela/item',
      element: <TableItem />,
    },
    {
      path: '/adicionar/item',
      element: <FormItem />,
    },
  ]);

  return (
    <>
      <RouterProvider router={rotas} />
    </>
  );
}

export default App;
