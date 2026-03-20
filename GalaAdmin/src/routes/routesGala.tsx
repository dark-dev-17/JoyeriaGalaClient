import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { useGalaAuth } from "../hooks/useGalaAuth/AuthGalaProvider";
import ProtectedRoute from "./ProtectedRoute";
import LoginPage from "../features/auth/login/LoginPage";
import Step1NewCartPage from "../features/ordering/Step1NewCart/Step1NewCart";
import ViewCartPage from "../features/ordering/cart/ViewCartPage";
import Step3Payement from "../features/ordering/cart/Step3Payement";
import Step3AddPaymentReferencePage from "../features/ordering/cart/Step3AddPaymentReferencePage";

const RoutesGala = () => {
    const auth = useGalaAuth();

    // Define public routes accessible to all users
    const routesForPublic = [
        {
            path: "/service",
            element: <div>Service Page public</div>,
        },
        {
            path: "/about-us",
            element: <div>About Us public</div>,
        },
    ];

    // Define routes accessible only to authenticated users
    const routesForAuthenticatedOnly = [
        {
            path: "/",
            element: <ProtectedRoute />, // Wrap the component in ProtectedRoute
            children: [
                {
                    path: "",
                    element: <div>User Home Page</div>,
                },
                { path: "/Step1-New-Cart-Page", element: <Step1NewCartPage /> },
                { path: "/ViewCart/:orderId", element: <ViewCartPage /> },
                { path: "/checkout/:orderId/step3Payment", element: <Step3Payement /> },
                { path: "/checkout/:orderId/Step3AddPaymentReference", element: <Step3AddPaymentReferencePage /> },
                // { path: "/customers/new", element: <CreateCustomer /> }, 
                // { path: "/customers/:idCustomer", element: <CustomerFolder /> },
                // { path: "/customers/:idCustomer/edit", element: <EditCustomer /> },
                // { path: "/orders", element: <NewCart /> },
                // {
                //     path: "/logout",
                //     element: <div>Ulogout</div>,
                // },
                // {
                //     path: "/login",
                //     element: <Navigate to="/" />
                // }
            ],
        },
    ];

    // Define routes accessible only to non-authenticated users
    const routesForNotAuthenticatedOnly = [
        {
            path: "/",
            element: <div>Home Page</div>,
        },
        {
            path: "/login",
            element: <LoginPage/>,
        },
    ];

    // Combine and conditionally include routes based on authentication status
    const router = createBrowserRouter([
        ...routesForPublic,
        ...(!auth?.accessToken ? routesForNotAuthenticatedOnly : []),
        ...routesForAuthenticatedOnly,
    ]);

    // Provide the router configuration using RouterProvider
    return <RouterProvider router={router} />;
}

export default RoutesGala;