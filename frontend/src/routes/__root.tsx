import { createRootRoute, Outlet } from '@tanstack/react-router';

import { productName } from '@/app/brand';

export const Route = createRootRoute({
  component: RootLayout,
});

function RootLayout() {
  return (
    <div className="min-h-screen bg-surface text-content">
      <header className="border-b px-6 py-3 font-medium">{productName}</header>
      <main className="p-6">
        <Outlet />
      </main>
    </div>
  );
}
