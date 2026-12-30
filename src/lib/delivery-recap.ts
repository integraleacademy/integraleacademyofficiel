// Older CMS entries repeat two date ranges in the public notes. Keep the
// instructions around them, but never let that copy override the timetable.
const datedRecap = /(?:e[-‑ ]learning|distanciel|à\s+distance)\s+du\s+(\d{1,2}\/\d{1,2}\/\d{4})\s+au\s+(\d{1,2}\/\d{1,2}\/\d{4})(?:\s*\(([^()]+)\))?\s*[·•;–—-]\s*(?:en\s+)?présentiel\s+du\s+(\d{1,2}\/\d{1,2}\/\d{4})\s+au\s+(\d{1,2}\/\d{1,2}\/\d{4})(?!\d)(?:\s*\(([^()]+)\))?\.?/i;

function isoDate(date: string) {
  const [day, month, year] = date.split('/');
  return [year, month.padStart(2, '0'), day.padStart(2, '0')].join('-');
}

export function deliveryRecap(notes?: string | null) {
  if (!notes) return null;
  const match = datedRecap.exec(notes);
  if (!match) return null;
  const dates = [match[1], match[2], match[4], match[5]].map(isoDate);
  const before = notes.slice(0, match.index).trim().replace(/\s*[·•;]$/, '');
  const after = notes.slice(match.index + match[0].length).trim().replace(/^[·•;]\s*/, '');
  return {
    remaining: [before, after].filter(Boolean).join(' '),
    distanceHours: match[3],
    centreHours: match[6],
    matches(remoteStart: string, remoteEnd: string, onsiteStart: string, onsiteEnd: string) {
      return [remoteStart, remoteEnd, onsiteStart, onsiteEnd].every((date, i) => date === dates[i]);
    },
  };
}
