import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom"
import LoginPage from "../features/auth/LoginPage";
import DashboardPage from "../features/dashboard/DashboardPage";
import { useAuth } from "../hooks/useContext";
import type { ReactNode } from "react";

const AppRouter = () => {

    const { isAuthenticated } = useAuth();

    const LoginLayout = ({ children }: { children: ReactNode }) => (
        <div>
            {children}
        </div>
    );
    
    return (
        <BrowserRouter>
            <Routes>
                <Route 
                path="/"
                element={
                    !isAuthenticated ? (
                    // eslint-disable-next-line react-hooks/static-components
                    <LoginLayout>
                        <LoginPage/>
                    </LoginLayout>
                    ) : (
                        <Navigate to="/dashboard" replace />
                    )
                }/>
                <Route path="/dashboard" element={<DashboardPage/>}/>
            </Routes>
        </BrowserRouter>
    );
}

export default AppRouter;