import { lazy, Suspense } from "react";
import { createBrowserRouter, Outlet, RouterProvider, useLocation } from "react-router-dom";
import ProtectedRoute from "./components/layout/ProtectedRoute";
import AppLayout from "./components/layout/AppLayout";
import PublicRoute from "./components/layout/PublicRoute";
import { PublicRouteSkeleton } from "./components/ui/PageSkeletons";

const Home = lazy(() => import("./pages/Home"));
const Login = lazy(() => import("./pages/Login"));
const Register = lazy(() => import("./pages/Register"));
const Dashboard = lazy(() => import("./pages/Dashboard"));
const Workout = lazy(() => import("./pages/Workout"));
const WorkoutHistory = lazy(() => import("./pages/WorkoutHistory"));
const WorkoutDetail = lazy(() => import("./pages/WorkoutDetail"));
const ExerciseDetail = lazy(() => import("./pages/ExerciseDetail"));
const Diet = lazy(() => import("./pages/Diet"));
const AITrainer = lazy(() => import("./pages/AITrainer"));
const AIDiet = lazy(() => import("./pages/AIDiet"));

function RootLayout() {
  const { pathname } = useLocation();
  const publicPage = ["/", "/login", "/register"].includes(pathname);
  return (
    <Suspense key={publicPage ? pathname : "protected"} fallback={<PublicRouteSkeleton />}>
      <Outlet />
    </Suspense>
  );
}

const router = createBrowserRouter([
  {
    path: "/",
    element: <RootLayout />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        element: <PublicRoute />,
        children: [
          {
            path: "login",
            element: <Login />,
          },
          {
            path: "register",
            element: <Register />,
          },
        ],
      },
      {
        element: <ProtectedRoute />,
        children: [
          {
            element: <AppLayout />,
            children: [
              {
                path: "dashboard",
                element: <Dashboard />,
              },
              {
                path: "workout",
                element: <Workout />,
              },
              {
                path: "workout-history",
                element: <WorkoutHistory />,
              },
              {
                path: "workout/:workoutId",
                element: <WorkoutDetail />,
              },
              {
                path: "workout/:workoutId/:exerciseId",
                element: <ExerciseDetail />,
              },
              {
                path: "diet",
                element: <Diet />,
              },
              {
                path: "ai-diet",
                element: <AIDiet />,
              },
              {
                path: "ai-trainer",
                element: <AITrainer />,
              },
            ],
          },
        ],
      },
    ],
  },
]);

const App = () => {
  return <RouterProvider router={router} />;
};

export default App;
