import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import ForgotPassword from './pages/auth/ForgotPassword';
import Layout from './layouts/Layout';
import Dashboard from './pages/dashboard/Dashboard';
import CustomerList from './pages/customer/CustomerList';
import CustomerForm from './pages/customer/CustomerForm';
import PharmistProfile from './pages/profile/PharmistProfile';
import OrderGenerateList from './pages/order-generate/OrderGenerateList';
import OrderGenerateForm from './pages/order-generate/OrderGenerateForm';
import OrderDeliveryList from './pages/order-delivery/OrderDeliveryList';
import OrderDeliveryForm from './pages/order-delivery/OrderDeliveryForm';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />

        {/* Admin Routes */}
        <Route path="/admin" element={<Layout />}>
          <Route index element={<Navigate to="/admin/dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />

          <Route path="customer-management" element={<CustomerList />} />
          <Route path="customer-management/add" element={<CustomerForm />} />

          <Route path="pharmist-profile" element={<PharmistProfile />} />

          <Route path="order-generate" element={<OrderGenerateList />} />
          <Route path="order-generate/add" element={<OrderGenerateForm />} />

          <Route path="order-delivery" element={<OrderDeliveryList />} />
          <Route path="order-delivery/add" element={<OrderDeliveryForm />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
