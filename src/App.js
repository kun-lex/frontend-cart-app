import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Provider } from 'react-redux';
import Home from "./pages/Home";
import Cart from "./pages/Cart";
import MainNavigationBar from "./components/Navigation/MainNavigationBar";
import { store } from "./store/store";

function App() {
  return (
    <Provider store={store}>
      <Router>
        {/* Full background wrapper */}
        <div className="min-h-screen bg-gray-50">
          <MainNavigationBar />

          {/* Content wrapper with max-width */}
          <div className="pt-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="*" element={<h1>404 - Page Not Found</h1>} />
            </Routes>
          </div>
        </div>
      </Router>
    </Provider>
  );
}

export default App;
