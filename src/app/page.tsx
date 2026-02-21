import { HomeContent } from '@/components/home/HomeContent';
import { env } from '@/env';

async function getUpcomingEvents() {
  try {
    const baseUrl = env.NEXTAUTH_URL || 'http://localhost:3000';
    const res = await fetch(`${baseUrl}/api/events`, {
      cache: 'no-store'
    });
    if (!res.ok) return [];
    const events = await res.json();
    return events.slice(0, 3);
  } catch (error) {
    return [];
  }
}

export default async function Home() {
  const upcomingEvents = await getUpcomingEvents();
  return <HomeContent upcomingEvents={upcomingEvents} />;
}
