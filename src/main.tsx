import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import { store } from "./store";
import { MantineProvider } from "@mantine/core";
import "@mantine/core/styles.css";

import "./index.css";
import App from "./App.tsx";
import { BrowserRouter } from "react-router-dom";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter  basename="/hh-copy">
    <Provider store={store}>
      <MantineProvider>
        <App />
      </MantineProvider>
    </Provider>
    </BrowserRouter>
  </StrictMode>,
);
