// The presentation and the Néo report on A3P share the visitor's explicit sound choice.
const preferences = new WeakMap<Element, { muted: boolean }>();

export function courseFilmSound(element: Element) {
  const page = element.closest('[data-course-design]') ?? element;
  let preference = preferences.get(page);
  if (!preference) {
    preference = { muted: false };
    preferences.set(page, preference);
  }
  return preference;
}
