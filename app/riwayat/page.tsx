import type { Metadata } from 'next';
import HistoryView from '@/components/history-view';
import SiteFooter from '@/components/site-footer';

export const metadata: Metadata = {
  title: 'Riwayat',
  description: 'Waktu di layar, postur, jeda, dan stres selama beberapa minggu terakhir, dari data yang kesimpan di browsermu.',
};

export default function HistoryPage() {
  return (
    <>
      {/* At least a screen tall, so the footer starts below the fold and doesn't jump when the history loads in. */}
      <main className="mx-auto min-h-[calc(100svh-4rem)] max-w-6xl px-4 pt-8 pb-20 sm:px-8">
        <HistoryView />
      </main>
      <SiteFooter />
    </>
  );
}
