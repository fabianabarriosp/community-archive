// (W) Sound playing (Coralie).  URL: /wall/sound — test page: always shows the record.
import WallCoralie from '@/components/wall-coralie/WallCoralie';

export default function Page() {
  return <WallCoralie force="sound" demo={{ collectionId: 'carnaval-at-home', playing: true, at: 64 }} />;
}
