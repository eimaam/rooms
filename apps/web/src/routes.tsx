import { createBrowserRouter, redirect } from "react-router-dom";
import { LandingPage } from "./pages/LandingPage";
import AuthPage from "./features/auth/AuthPage";
import OnboardingLayout from "./features/onboarding/components/OnboardingLayout";
import ErrorPage from "./pages/404";
import UsernameStep from "./features/onboarding/components/UsernameStep";
import JoinRoom from "./features/onboarding/components/JoinRoom";
import InvalidRoomLink from "./features/room/components/InvalidRoomLink";
import { requireAuth } from "./lib/auth-guard";
import { getAuth } from "./features/auth/hooks/useAuth";


export const router = createBrowserRouter([
    {
        path: "/",
        Component: LandingPage,
    },
    {
        path: "auth",
        loader: () => {
            const isAuthenticated = getAuth().isAuthenticated
            return isAuthenticated ? redirect("/rooms") : null
        },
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
                path: "join-room",
                loader: requireAuth,
                Component: JoinRoom
            },
        ]
    },
    {
        path: "rooms",
        children: [
            {
                path: "join",
                Component: InvalidRoomLink
            }
        ]
    },

    {
        path: "*",
        Component: ErrorPage
    },

]);
