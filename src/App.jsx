import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './contexts/AuthContext';
import { ThemeProvider } from './contexts/ThemeContext';
import Header from './components/Header';
import Footer from './components/Footer';
import PrivateRoute from './components/PrivateRoute';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import AllProducts from './pages/AllProducts';
import ProductDetails from './pages/ProductDetails';
import AddExport from './pages/AddExport';
import MyExports from './pages/MyExports';
import MyImports from './pages/MyImports';
import './App.css';

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <Router>
          <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col transition-colors">
            <Header />
            <main className="flex-grow">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/products" element={<AllProducts />} />
                <Route
                  path="/products/:id"
                  element={
                    <PrivateRoute>
                      <ProductDetails />
                    </PrivateRoute>
                  }
                />
                <Route
                  path="/add-export"
                  element={
                    <PrivateRoute>
                      <AddExport />
                    </PrivateRoute>
                  }
                />
                <Route
                  path="/my-exports"
                  element={
                    <PrivateRoute>
                      <MyExports />
                    </PrivateRoute>
                  }
                />
                <Route
                  path="/my-imports"
                  element={
                    <PrivateRoute>
                      <MyImports />
                    </PrivateRoute>
                  }
                />
              </Routes>
            </main>
            <Footer />
          </div>
          <Toaster position="top-right" />
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
