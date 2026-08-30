import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.tsx";
import { RouterProvider } from "react-router-dom";
import { router } from "./router";
import { makeServer } from "./mocks/server.ts";
import { QueryClientProvider, QueryClient } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { TanStackDevtools } from "@tanstack/react-devtools";
import { formDevtoolsPlugin } from "@tanstack/react-form-devtools";
import { GlobalClientStateProvider } from "./context/GlobalClientStateProvider";
if (import.meta.env.DEV) {
  makeServer();
}

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60 * 1000,
    },
  },
});

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <GlobalClientStateProvider>
        <App>
          <RouterProvider router={router} />
        </App>
      </GlobalClientStateProvider>
      <ReactQueryDevtools initialIsOpen={false} />
      <TanStackDevtools
        config={{ hideUntilHover: true }}
        plugins={[formDevtoolsPlugin()]}
      />
    </QueryClientProvider>
  </React.StrictMode>,
);
