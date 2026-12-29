function skeleton(s: string): string {
  return s
    .normalize('NFC')
    .replace(/[ङञणनम]\u094d(?=[क-ह])/g, '')
    .replace(/[ंँऽ।॥]/g, '')
    .replace(/[ोे]पनिषद/g, 'उपनिषद')
    .split(/[^\u0900-\u097f]+/)
    .filter((w) => w !== 'आणि' && w !== 'व' && w !== 'च')
    .map((w) =>
      w
        .replace(/ा[नण]ि$/, '')
        .replace(/[मन]\u094d$/, '')
        .replace(/[ािीुूेोः\u094d]+$/, ''),
    )
    .join('')
    .replace(/\u094d/g, '')
    .replace(/[िीुू]/g, '')
    .replace(/ळ/g, 'ल')
    .replace(/ण/g, 'न')
    .replace(/औ/g, 'ओ');
}

/** The Sanskrit name, or '' when the title already says it in Marathi spelling (शुक्रनीति / शुक्रनीती). */
export function distinctDeva(deva: string | undefined, title: string): string {
  if (!deva) return '';
  const a = skeleton(deva);
  return a.length > 1 && skeleton(title).includes(a) ? '' : deva;
}
