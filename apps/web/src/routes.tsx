import { createBrowserRouter } from "react-router-dom";
import { LandingPage } from "./pages/LandingPage";
import AuthPage from "./features/auth/AuthPage";
import OnboardingLayout from "./features/onboarding/components/OnboardingLayout";
import ErrorPage from "./pages/404";
import UsernameStep from "./features/onboarding/components/UsernameStep";
import JoinRoom from "./features/onboarding/components/JoinRoom";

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
        path: "/onboarding",
        Component: OnboardingLayout,
        children: [
            {
                index: true, Component: UsernameStep
            },
            {
                path: "join-room", Component: JoinRoom
            },
        ]
    },
    {
        path: "*",
        Component: ErrorPage
    },

]);
