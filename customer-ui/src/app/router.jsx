import { createBrowserRouter } from "react-router-dom";

import HomePage from "@/features/home/pages/HomePage";
import OffersPage from "@/features/offers/pages/OffersPage";
import JourneyPage from "@/features/journey/pages/JourneyPage";
import HistoryPage from "@/features/history/pages/HistoryPage";
import DriverDashboard from "@/features/driver/pages/DriverDashboard";

import CustomerLayout from "@/components/layout/CustomerLayout";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <CustomerLayout />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: "offers/:journeyId",
        element: <OffersPage />,
      },
      {
        path: "journey/:journeyId",
        element: <JourneyPage />,
      },
      {
        path: "history",
        element: <HistoryPage />,
      },
      {
        path: "driver",
        element: <DriverDashboard />,
      },
    ],
  },
]);
