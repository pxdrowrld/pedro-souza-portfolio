import NotFound from './pages/NotFound'
import { createBrowserRouter, RouterProvider } from 'react-router'
import Layout from './components/layout/Layout'
import Home from './pages/Home'


const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      // Página única: "/" e "/sobre", "/projetos", "/contato" usam o mesmo componente (não remonta ao trocar)
      { path: ':secao?', element: <Home /> },
      { path: '*', element: <NotFound /> },
    ],
  },
])

export default function App() {
  return <RouterProvider router={router} />
}
