import stories from '@/data/training-film-stories.json';
import { LocalCourseFilm } from './LocalCourseFilm';

type Film = keyof typeof stories.films;

export function TrainingPresentationFilm({ film }: { film: Film }) {
  const story = stories.films[film];
  const isBts = film.startsWith('bts-');
  const contact = isBts ? stories.contacts.bts : stories.contacts.centre;
  const transcript = [
    `${story.label}. ${story.fullName}.`,
    ...story.scenes.map(scene => `${scene.lead} ${scene.accent} ${scene.note}`),
    story.invitation.join(' '),
    `${contact.caption}. ${contact.phone}.`,
  ].join(' ');

  return (
    <LocalCourseFilm film={film} label={story.label} title={story.title} duration="30 s"
      assetVersion={1} transcriptId={`${film}-film-transcript`}
      action={isBts ? { href: '#admission', label: 'Voir les modalités d’admission' } : undefined}>
      {transcript}
    </LocalCourseFilm>
  );
}
