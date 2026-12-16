// Test page: the mosaic with a collection big.  URL: /wall/collection
import WallCoralie from '@/components/wall-coralie/WallCoralie';

export default function Page() {
  return <WallCoralie force="collection" demo={{ collectionId: 'carnaval-1970s' }} />;
}
