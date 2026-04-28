import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import {
    RouterProvider,
    createBrowserRouter,
} from "react-router";
import { Home } from "./pages/Home";
import { BookingForm } from "./pages/BookingForm";
import { Maintenance } from "./pages/Maintenance";

const router = createBrowserRouter([
    {
        path: "/",
        element: <App />,
        children: [
            { index: true, element: <Home /> },
            { path: "booking-form", element: <BookingForm /> },
            { path: "maintenance", element: <Maintenance /> },
        ],
    },
]);

createRoot(document.getElementById("root")).render(
    <StrictMode>
        <RouterProvider router={router} />
    </StrictMode>,
);
