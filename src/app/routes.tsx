import { createBrowserRouter } from "react-router";
import RootLayout from "./components/RootLayout";
import HomePage from "./pages/HomePage";
import CollectionsPage from "./pages/CollectionsPage";
import MyAccountPage from "./pages/MyAccountPage";
import AboutPage from "./pages/AboutPage";
import ContactPage from "./pages/ContactPage";
import CheckoutPage from "./pages/CheckoutPage";
import OrderConfirmedPage from "./pages/OrderConfirmedPage";
import CartPage from "./pages/CartPage";

export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      { path: "/", Component: HomePage },
      { path: "/collections/mens", Component: CollectionsPage },
      { path: "/collections/womens", Component: CollectionsPage },
      { path: "/my-account", Component: MyAccountPage },
      { path: "/about", Component: AboutPage },
      { path: "/contact", Component: ContactPage },
      { path: "/cart", Component: CartPage },
      { path: "/checkout", Component: CheckoutPage },
      { path: "/order-confirmed", Component: OrderConfirmedPage },
    ],
  },
]);
