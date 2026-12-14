// (P) Are you still there? (Coralie).  URL: /ipad/still-there
// Demo page: the question shows right away. On the other screens it appears by itself after 60 s without a touch.
import IpadShell from '@/components/ui/IpadShell';
import Discover from '@/components/ipad/coralie/Discover';

export default function Page() {
  return (
    <IpadShell back="/ipad" crumb="Discover · Map">
      <Discover askStillThere />
    </IpadShell>
  );
}
