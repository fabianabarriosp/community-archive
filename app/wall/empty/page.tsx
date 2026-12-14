// (W) Empty result (Coralie).  URL: /wall/empty — test page: always shows "Nothing here yet".
import WallCoralie from '@/components/wall-coralie/WallCoralie';

export default function Page() {
  return <WallCoralie force="empty" demo={{ district: 'Woensel-Noord' }} />;
}
