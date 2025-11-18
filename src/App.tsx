import "./App.css";
import { MantineProvider } from "@mantine/core";
import "@mantine/core/styles.css";
import { BrowserRouter, useRoutes } from "react-router-dom";
import router from "./routes/routes";

function AppRoutes() {
  const routes = useRoutes(router);
  return routes;
}

function App() {
  return (
    <MantineProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </MantineProvider>
  );
}

export default App;
