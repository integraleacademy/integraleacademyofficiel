/** Individual BTS pages provide their own contact, FAQ and mobile actions. */
export function isBtsCoursePath(pathname: string | null | undefined) {
  return /^\/bts\/[^/]+\/*$/.test(pathname ?? '');
}
