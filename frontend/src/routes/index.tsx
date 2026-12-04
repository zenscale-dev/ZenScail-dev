import { createFileRoute } from '@tanstack/react-router';

import { productName } from '@/app/brand';

export const Route = createFileRoute('/')({
  component: HomePage,
});

function HomePage() {
  return <h1 className="text-2xl font-semibold">{productName}</h1>;
}
