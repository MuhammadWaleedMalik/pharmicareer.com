import { redirect } from 'next/navigation';

export default function RSSRedirect() {
  redirect('/articles');
}
