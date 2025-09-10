import { lazy, StrictMode, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import About from './components/About.jsx';
import Contact from './components/Contact.jsx';
import Error from './components/Error.jsx';
import Body from './components/Body.jsx';
import Restaurant from './components/Restaurant.jsx';
import Shimmer from './components/Shimmer.jsx';
import Cart from './components/Cart.jsx';

const Grocery = lazy(()  => import('./components/Grocery.jsx'))
const appRoutes = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [
      {
        path:'/',
        element:<Body/>
      },
      {
        path: '/About',
        element: <About />
      },
      {
        path: '/contact',
        element: <Contact />
      },
      {
        path:'restaurant/:id',
        element:<Restaurant/>
      },
      {
        path:'/Grocery',
        element:<Suspense fallback={<Shimmer/>}><Grocery/></Suspense>
      },
      {
        path:'/cart',
        element:<Cart/>
      }
    ],
    errorElement: <Error />
  },

])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={appRoutes} />
  </StrictMode>,
)
