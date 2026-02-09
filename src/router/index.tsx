// src/route/index.ts
import { createBrowserRouter, Outlet } from "react-router";
import MainLayout from "../layouts/MainLatout";
import HomePage from "../pages/HomePage";
import LoginPage from "../pages/LoginPage";
import RegisterPage from "../pages/RegisterPage";
import TodosPage from "../pages/TodosPage";
import HealthRecordsPafe from "../pages/HealthRecordsPafe";
import UpdateTodoPage from "../pages/UpdetePage";
// import PrivateRoute from "../components/PeivaeRoute";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      { index: true, element: <HomePage /> },
      {
        path: "auth",
        children: [
          { path: "login", element: <LoginPage /> },
          { path: "register", element: <RegisterPage /> },
        ],
      },
      {
        path: "health-records",
        element: <HealthRecordsPafe />,
        children: [
          {
            path: ":page",
            element: <TodosPage />,
          },
          { path: "update/:id", element: <UpdateTodoPage /> },
        ],
      },
    ],
  },
]);
HealthRecordsPafe;
