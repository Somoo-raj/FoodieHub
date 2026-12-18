import { Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
// Shared layout and page components used by the application routes.
import Navbar from "./components/Navbar";
import Home from "./Pages/Home";
import Menu from "./Pages/Menu";
import Cart from "./Pages/Cart";
import Orders from "./Pages/Orders";
import Profile from "./Pages/Profile";
import Checkout from "./Pages/CheckOut";
import OrderDetails from "./Pages/OrderDetails";
import Admin from "./Pages/Admin";
import MenuManagenent from "./Pages/MenuManagenent";
import Footer from "./components/Footer";
import OrderItemDetails from "./Pages/OrderItemDetails";
import FoodDetails from "./Pages/FoodDetails";
import Login from "./Pages/Login";
import Signup from "./Pages/Signup";

function App() {

  return (
    <div className="app">
      <AuthProvider>
        {/* Render the navigation bar on every page. */}
        <Navbar />
        {/* Define the page shown for each application URL. */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/menu" element={<Menu />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/order/:id" element={<OrderDetails />} />
          <Route path="/order-item/:orderId/:itemIndex" element={<OrderItemDetails />} />
          <Route path="/admin" element={<Admin />} />
          <Route path="/admin-item/:orderId/:itemIndex" element={<OrderItemDetails />} />
          <Route path="/menu-management" element={<MenuManagenent />} />
          <Route path="/food/:id" element={<FoodDetails />} />
          {/* Route for user login page. */}
          <Route path="/login" element={<Login />} />
          {/* Route for new user registeration page. */}
          <Route path="/signup" element={<Signup />} />
        </Routes>
        {/* Render the footer on every page. */}
        <Footer />
      </AuthProvider>
    </div>
  );
}

export default App;