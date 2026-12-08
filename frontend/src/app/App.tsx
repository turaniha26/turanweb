// App shell: wraps the whole site in its providers (data cache, translations, router). Rarely edited.
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { RouterProvider } from 'react-router';
import '../lib/i18n';
import { router } from './router';

const queryClient = new QueryClient({ defaultOptions: { queries: { staleTime: 60_000 } } });

export function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>
  );
}
