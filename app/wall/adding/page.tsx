// Test page: the empty square waiting for a new memory.  URL: /wall/adding
import WallCoralie from '@/components/wall-coralie/WallCoralie';

export default function Page() {
  return <WallCoralie force="adding" demo={{ collectionId: 'carnaval-1970s' }} />;
}
