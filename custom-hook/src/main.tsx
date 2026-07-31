import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { AuthProvider } from './store/AuthContext.tsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { CartProvider } from './store/CarritoContext.tsx'

const routes = createBrowserRouter([
  {
    path: '/',
    element: <App />,
  },
  {
    path: '/auth',
    element: <App />,
  },
])

createRoot(document.getElementById('root')!).render(
  <AuthProvider>
    <CartProvider>
      <RouterProvider router={routes} />
    </CartProvider>
  </AuthProvider>
)
