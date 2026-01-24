import { createBrowserRouter } from "react-router-dom";
import { LandingPage } from "./pages/LandingPage";
import AuthPage from "./features/auth/auth";
import OnboardingLayout from "./features/onboarding/onboarding-layout";
import ErrorPage from "./pages/404";

export const router = createBrowserRouter([
    {
        path: "/",
        Component: LandingPage,
    },
        {
                path: "auth",
                Component: AuthPage
            },
    {
        path:"*",
        Component: ErrorPage
    },
    
]);
