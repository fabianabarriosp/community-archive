// P2 · Request sent.  URL: /phone/removal/sent?m=punks-1
import PhoneShell from '@/components/phone/PhoneShell';
import DoneIcon from '@/components/phone/DoneIcon';
import Steps from '@/components/phone/Steps';
import Heading from '@/components/ui/Heading';

export default function RemovalSentPage() {
  return (
    <PhoneShell center>
      <DoneIcon />
      <Heading title="Request sent" sub="Thank you for telling us." />
      <Steps items={[
        'It is hidden from the wall and the website right away.',
        'A librarian checks your request and blurs your face.',
        'We e-mail you within [number] days to say it is done.',
      ]} />
    </PhoneShell>
  );
}
