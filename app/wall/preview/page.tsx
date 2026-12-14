// (W) Preview (Coralie).  URL: /wall/preview — test page: always shows the preview (a collection growing in place).
import WallCoralie from '@/components/wall-coralie/WallCoralie';

export default function Page() {
  return <WallCoralie force="preview" demo={{ collectionId: 'carnaval-at-home' }} />;
}
