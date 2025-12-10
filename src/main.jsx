import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import Product from './Product.jsx';
import Users from './Users.jsx';
import Shop from './Shop.jsx';
const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [


      {
        path: "Product",
        element: <Product />,
      },
      {
        path: "Users",
        element: <Users />,
      },
      {
        path: "Shop",
        element: <Shop />,
      }, {
        path: "Product",
        element: <Product />,
      },
      {
        path: "Users",
        element: <Users />,
      },
      {
        path: "Shop",
        element: <Shop />,
      }
    ]

  },

]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
