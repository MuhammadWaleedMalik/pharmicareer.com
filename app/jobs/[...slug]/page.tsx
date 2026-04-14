import { redirect } from 'next/navigation';

export default function JobCategoryPage({ params }: { params: { slug: string[] } }) {
  const query = params.slug?.join(' ') || '';
  redirect(`/find-job?search=${encodeURIComponent(query)}`);
}
