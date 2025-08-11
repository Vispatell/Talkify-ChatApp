import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Login from "./pages/authentication/Login.jsx";
import Home from "./pages/Home/Home.jsx";
import SignUp from "./pages/authentication/Signup.jsx";
import { store } from "./store/store.js";
import { Provider } from "react-redux";
import "@fortawesome/fontawesome-free/css/all.min.css";
import PrivateRoute from "./components/PrivateRoute.jsx";
import RedirectIfAuthenticated from "./components/RedirectIfAuthenticated.jsx";

const router = createBrowserRouter([
  {
    path: "/",
    element: (
      <PrivateRoute>
        <Home />
      </PrivateRoute>
    ),
  },
  {
    path: "/sign-up",
    element: (
      <RedirectIfAuthenticated>
        <SignUp />
      </RedirectIfAuthenticated>
    ),
  },
  {
    path: "/login",
    element: (
      <RedirectIfAuthenticated>
        <Login />
      </RedirectIfAuthenticated>
    ),
  },
]);

createRoot(document.getElementById("root")).render(
  <Provider store={store}>
    <App />
    <RouterProvider router={router} />
  </Provider>,
);
