import type { RouteObject } from "react-router-dom";
import Layout from "../layout/layout";
import CoctelPage from "../pages/Coctel";

const router: RouteObject[] = [
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        path: "/cocteles",
        element: <CoctelPage />,
      },
    ],
  },
];

export default router;
