// Test page: nothing found yet (just the empty square).  URL: /wall/empty
import WallCoralie from '@/components/wall-coralie/WallCoralie';

export default function Page() {
  return <WallCoralie force="empty" demo={{ district: 'Woensel-Noord' }} />;
}
