import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from "react-router/dom";
import './index.css'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import AppProviders from './AppProviders.tsx';
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { router } from './routes/routes.tsx';
import { KeycloakProvider } from './KeycloakContext.tsx';
// import { persistCache } from "apollo3-cache-persist";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      staleTime: 1000 * 5,
    },
  },
});

// client.clearStore();
// async function configureCachePersistence() {
//   await persistCache({
//     cache,
//     storage: window.localStorage,
//   })
// }

// configureCachePersistence();

// const router = createBrowserRouter([
//   {
//     path: "/",
//     element: <App />,
//   },
// ]);

createRoot(document.getElementById('root')!).render(
  // <StrictMode>
  //   <RouterProvider router={router} />,
  // </StrictMode>,
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <KeycloakProvider>
      <AppProviders>
        <RouterProvider router={router} />
      </AppProviders>
    </KeycloakProvider>
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  </StrictMode>
)
