'use client';
// Fabiana — P2 removal request form.
import { useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import Button from '@/components/ui/Button';
import Field from './Field';
import Choice from './Choice';
import Consent from './Consent';
import './phone.css';

export default function RemovalForm({ memoryId }: { memoryId: string }) {
  const router = useRouter();
  const [what, setWhat] = useState('blur');
  const [email, setEmail] = useState('');
  const [note, setNote] = useState('');
  const [ok, setOk] = useState(false);

  function send(e: FormEvent) {
    e.preventDefault();
    router.push(`/phone/removal/sent?m=${memoryId}`);
  }

  return (
    <form onSubmit={send} style={{ display: 'contents' }}>
      <Choice legend="What should we do?" name="what" value={what} onChange={setWhat}
        options={[{ value: 'blur', label: 'Blur my face' }, { value: 'remove', label: 'Remove the whole photo' }]} />
      <Field label="Your e-mail" name="email" type="email" placeholder="name@example.com" value={email} onChange={setEmail} required />
      <Field label="Anything we should know?" name="note" placeholder="e.g. the person on the left" optional value={note} onChange={setNote} />
      <Consent checked={ok} onChange={setOk}>I am in this photo, or I ask for someone who is.</Consent>
      <Button type="submit" full disabled={!ok || !email}>Send request</Button>
    </form>
  );
}
