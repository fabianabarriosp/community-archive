// (P) Year Picker (Coralie).  URL: /ipad/years
import IpadShell from '@/components/ui/IpadShell';
import YearPicker from '@/components/ipad/coralie/YearPicker';

export default function Page() {
  return (
    <IpadShell back="/ipad/discover" crumb="Discover · Years">
      <YearPicker />
    </IpadShell>
  );
}
