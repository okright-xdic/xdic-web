import { redirect } from 'next/navigation';

export const dynamic = 'force-dynamic';
// export const dynamic = 'force-static';

export default async function MPage({ searchParams: xdicSearchParamsPromise }: { searchParams: Promise<{ q?: string }> }) {
  const searchParams = await xdicSearchParamsPromise;
  const q = searchParams?.q ? `?q=${encodeURIComponent(searchParams.q)}` : '';
  redirect('/' + q);
}
