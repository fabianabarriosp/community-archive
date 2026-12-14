'use client';
// Fabiana — P1 upload form. While it is open, the wall shows "Your memory goes here".
import { useEffect, useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import Button from '@/components/ui/Button';
import Field from './Field';
import Choice from './Choice';
import Consent from './Consent';
import { setWallState } from '@/lib/wall-state';
import type { Collection } from '@/lib/memories';
import './phone.css';

export default function UploadForm({ collection }: { collection: Collection }) {
  const router = useRouter();
  const [file, setFile] = useState('');
  const [title, setTitle] = useState('');
  const [story, setStory] = useState('');
  const [who, setWho] = useState('library');
  const [ok, setOk] = useState(false);

  useEffect(() => { setWallState({ screen: 'adding', collectionId: collection.id }); }, [collection.id]);

  function send(e: FormEvent) {
    e.preventDefault();
    // Prototype: nothing is uploaded yet — we only go to the thank-you screen.
    router.push(`/phone/upload/thanks?c=${collection.id}`);
  }

  return (
    <form onSubmit={send} style={{ display: 'contents' }}>
      <label className="ph-upload">
        <strong>{file ? '✓ ' + file : '+ Choose a photo, video, song or story'}</strong>
        <span>{file ? 'tap to choose another one' : 'take a photo now, or pick one from your phone'}</span>
        <input type="file" accept="image/*,video/*,audio/*" onChange={e => setFile(e.target.files?.[0]?.name ?? '')} />
      </label>
      <Field label="Title" name="title" placeholder="Give it a short title" value={title} onChange={setTitle} required />
      <Field label="The story behind it" name="story" placeholder="What happened? Who is in it?" optional multiline value={story} onChange={setStory} />
      <Choice legend="Who can see it?" name="who" value={who} onChange={setWho}
        options={[{ value: 'library', label: 'Only here in the library' }, { value: 'online', label: 'Here and on the website' }]} />
      <Consent checked={ok} onChange={setOk}>I made this, or I have permission to share it.</Consent>
      <Button type="submit" full disabled={!ok || !title}>Send for review</Button>
    </form>
  );
}
