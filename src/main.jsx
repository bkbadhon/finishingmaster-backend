import { StrictMode } from 'react'
import React from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import "./index.css";
import UserList from './pages/UserList.jsx'
import Overview from './pages/Overview.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Order from './pages/Order.jsx'
import Customers from './pages/Customers.jsx'
import Products from './pages/Products.jsx'
import RolePermission from './pages/RolePermission.jsx'
import Suppliers from './pages/Suppliers.jsx'
import Staff from './pages/Staff.jsx'
import Notifications from './pages/Notifications.jsx'
import Audit from './pages/Audit.jsx'
import Analytics from './pages/Analytics.jsx'
import BackupRestore from './pages/BackupRestore.jsx'
import Settings from './pages/Settings.jsx'
import Categories from './pages/Categories.jsx'

const router = createBrowserRouter([
  {
    path: "/",
    element: <App></App>,
    children: [
        { index: true, element: <Overview /> },
      {
        path: "/dashboard",
        element: <Dashboard></Dashboard>
      },
      {
        path: "/orders",
        element: <Order></Order>
      },
      
      {
        path: "/users",
        element: <UserList></UserList>
      },
      {
        path: "/customers",
        element: <Customers></Customers>
      },
      {
        path: "/products",
        element: <Products></Products>
      },
      {
        path: "/roles-permissions",
        element: <RolePermission></RolePermission>
      },
      {
        path: "/suppliers",
        element: <Suppliers></Suppliers>
      },
      {
        path: "/staff",
        element: <Staff></Staff>
      },
      {
        path: "/notifications",
        element: <Notifications></Notifications>
      },
      {
        path: "/audit-logs",
        element: <Audit></Audit>
      },
      {
        path: "/analytics",
        element: <Analytics></Analytics>
      },
      {
        path: "/backup-restore",
        element: <BackupRestore></BackupRestore>
      },
      {
        path: "/system-settings",
        element: <Settings></Settings>
      },
      {
        path: "/categories",
        element: <Categories></Categories>
      },
      
    ]
  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
