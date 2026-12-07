import { createBrowserRouter } from "react-router";
import Login from "./Features/Auth/Pages/Login";
import Register from "./Features/Auth/Pages/Register";
import { Protected } from "./Features/Auth/Components/Protected";
import Home from "./Features/Interview/pages/Home";
import Interview from "./Features/Interview/pages/Interview";
export const router = createBrowserRouter([
    {
        path : "/login",
        element:<Login/>
    },
    {
        path : "/register",
        element : <Register/>
    },
      {
        path: "*",
        element: <h1>404 - Page Not Found</h1>
    },
     {
        path:"/",
        element: <Protected><Home/></Protected>
     },
     {
        path:"/interview/:interview",
        element:<Protected><Interview/></Protected>
     }
    
])
