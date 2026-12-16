// Test page: the mosaic with a collection big.  URL: /wall/preview
import WallCoralie from '@/components/wall-coralie/WallCoralie';

export default function Page() {
  return <WallCoralie force="preview" demo={{ collectionId: 'carnaval-at-home' }} />;
}
