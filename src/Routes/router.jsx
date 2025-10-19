import { createBrowserRouter } from "react-router";
import HomeLayout from "../Layouts/HomeLayout";

import CategoryNews from "../Components/Pages/CategoryNews";
import Home from "../Components/Pages/Home";

const router = createBrowserRouter([



    {
        path:'/',
        element: <HomeLayout></HomeLayout>,
        children: [
            {
                path: "",
                element: <Home></Home>
            },
            {
                path: "/category/:id",
                element: <CategoryNews></CategoryNews>,
                loader: () => fetch("/news.json"),
            },
        ]
        
    },
    {
        path:'/auth',
        element: <h1>This is Authentication </h1>
    },
    {
        path:'/news',
        element: <h1>This is news </h1>
    },
    {
        path:'/*',
        element: <h1>Error </h1>
    },
])
export default router