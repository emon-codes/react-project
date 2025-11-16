import { createBrowserRouter } from "react-router";

import Layout from "../assets/Layout";
import Home from "../Home";


const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout/>,
    children:[
    {
      index: true,
      element:<Home/>
    }
      



    ]




  },
]);

export default router
