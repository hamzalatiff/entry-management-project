import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Login from './Components/Auth/Login'
import Register from "./Components/Auth/Register";
import Layout from "./Components/common/layout";
import AllUser from './Pages/AdminDashboard/TotalUser'
import TotalUser from "./Pages/AdminDashboard/TotalUser";
import DashboardOverview from './Pages/AdminDashboard/dashBoard';
import AddUser from './Pages/AdminDashboard/AddUser';
import Exports from './Pages/AdminDashboard/Exports'

const router = createBrowserRouter([
  {
    path: "/login",
    element: <Login/>,
  },
  {
    path: "/register",
    element: <Register/>,
  },
  {
    path: "/layout",
    element: <Layout/>,
    children:[
      {
        path:"dashBoardOverview",
        element:<DashboardOverview/>
      },
       {
        path:"addUser",
        element:<AddUser/>
      },
      {
        path:"totalUser",
        element:<TotalUser/>
      },
       {
        path:"exports",
        element:<Exports/>
      },
      
      
       
      
    ]
  },
  
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;