// How it works (Fabiana) — after "Touch to start", before the map.  URL: /ipad/how
import IpadShell from '@/components/ui/IpadShell';
import HowItWorks from '@/components/ipad/fabiana/HowItWorks';

export default function Page() {
  return (
    <IpadShell back="/ipad" crumb="How it works">
      <HowItWorks />
    </IpadShell>
  );
}
