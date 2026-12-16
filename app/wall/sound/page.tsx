// Test page: the record spinning in the mosaic.  URL: /wall/sound
import WallCoralie from '@/components/wall-coralie/WallCoralie';

export default function Page() {
  return <WallCoralie force="sound" demo={{ collectionId: 'carnaval-at-home', playing: true, at: 64 }} />;
}
