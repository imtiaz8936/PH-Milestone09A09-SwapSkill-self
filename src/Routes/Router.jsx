import { createBrowserRouter } from "react-router";
import Root from "../Layouts/Root/Root";
import Home from "../Pages/Home";
import Profile from "../Pages/Profile";
import Register from "../Pages/Register";
import Login from "../Pages/Login";
import PrivateRoute from "./PrivateRoute";
import SkillDetails from "../Pages/skillDetails";
import BookedSkill from "../Pages/BookedSkill";
import EditProfile from "../Pages/EditProfile ";
import ErrorPage from "../Pages/ErrorPage";

export const router = createBrowserRouter([
    {
        path: '/',
        Component: Root,
        children: [
            {
                index: true,
                Component: Home
            },
            {
                path: '/profile',
                element: <PrivateRoute>
                    <Profile></Profile>
                </PrivateRoute>
            },
            {
                path: '/skill-details/:id',
                element: <PrivateRoute>
                    <SkillDetails></SkillDetails>
                </PrivateRoute>
            },
            {
                path: '/booked-skills',
                element: <PrivateRoute>
                    <BookedSkill></BookedSkill>
                </PrivateRoute>
            },
            {
                path: '/edit-profile',
                element: <PrivateRoute>
                    <EditProfile></EditProfile>
                </PrivateRoute>
            },
            {
                path: '/auth/register',
                Component: Register
            },
            {
                path: '/auth/login',
                Component: Login
            },

        ]
    },
    {
        path: '/*',
        Component: ErrorPage
    }
])