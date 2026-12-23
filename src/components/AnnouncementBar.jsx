import { CONFIG } from '../data/chikkiData';
import { IconSparkles } from './Icons';

export default function AnnouncementBar() {
  return (
    <div className="motto-strip">
      <IconSparkles size={14} className="motto-icon" /> {CONFIG.slogan} • Artisanal Small-Batch Winter Collection • Ahmedabad{' '}
      <IconSparkles size={14} className="motto-icon" />
    </div>
  );
}
