import { Navigate, Outlet } from "react-router-dom";
import { useGalaAuth } from "../hooks/useGalaAuth/AuthGalaProvider";
import AppNavbar from "../components/AppNavBar";
import { Container } from "react-bootstrap";

const ProtectedRoute = () => {
    const auth = useGalaAuth();

    // Check if the user is authenticated
    if (!auth?.accessToken) {
        // If not authenticated, redirect to the login page
        return <Navigate to="/login" />;
    }

    // If authenticated, render the child routes
    return (
        <>
            <AppNavbar></AppNavbar>
            <Container>
                <Outlet/>
            </Container>
        </>
    )
}

export default ProtectedRoute;