import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { AppLayout } from './components/layout/AppLayout';
import { CartProvider } from './features/cart/CartContext';
import { LanguageProvider } from './i18n';
import { OrderPage } from './pages/OrderPage';
import { StaffOrdersPage } from './pages/StaffOrdersPage';

export function AppRoutes() {
  return (
    <LanguageProvider>
      <CartProvider>
        <AppLayout>
          <Routes>
            <Route path="/" element={<OrderPage />} />
            <Route path="/staff/orders" element={<StaffOrdersPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </AppLayout>
      </CartProvider>
    </LanguageProvider>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  );
}
