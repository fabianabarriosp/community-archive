// Test page: the mosaic with one memory big.  URL: /wall/memory
import WallCoralie from '@/components/wall-coralie/WallCoralie';

export default function Page() {
  return <WallCoralie force="memory" demo={{ collectionId: 'carnaval-1970s' }} />;
}
