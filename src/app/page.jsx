import AnnouncementBar from '../components/AnnouncementBar';
import ChikkiStorefront from '../components/ChikkiStorefront';
import CraftSection from '../components/CraftSection';

export default function HomePage() {
  return (
    <>
      <AnnouncementBar />
      <ChikkiStorefront craftSlot={<CraftSection />} />
    </>
  );
}
