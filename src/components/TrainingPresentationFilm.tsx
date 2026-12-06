import stories from '@/data/training-film-stories.json';
import { LocalCourseFilm } from './LocalCourseFilm';

export type PresentationFilmId = keyof typeof stories.films;

export function TrainingPresentationFilm({ film }: { film: PresentationFilmId }) {
  const story = stories.films[film];
  const isBts = film.startsWith('bts-');
  const academic = isBts || /^(bachelor|mastere|tp)-/.test(film);
  const contact = isBts ? stories.contacts.bts : stories.contacts.centre;
  const transcript = [
    `${story.label}. ${story.fullName}.`,
    ...story.scenes.map(scene => `${scene.lead} ${scene.accent} ${scene.note}`),
    story.invitation.join(' '),
    `${contact.caption}. ${contact.phone}.`,
  ].join(' ');

  return (
    <LocalCourseFilm film={film} label={story.label} title={story.title} duration="30 s"
      assetVersion={4} transcriptId={`${film}-film-transcript`}
      action={academic ? { href: '#admission', label: 'Voir les modalités d’admission' } : 'series' in story ? { href: '#programme', label: 'Découvrir le programme' } : undefined}>
      {transcript}
    </LocalCourseFilm>
  );
}
