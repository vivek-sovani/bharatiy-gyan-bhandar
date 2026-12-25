import { Capacitor } from '@capacitor/core';

// Android's web view has no navigator.share, so the app goes through native plugins. The app shows the
// live site, so an app installed before the plugins were added reaches this code without them.
const appCanShare = () => Capacitor.isPluginAvailable('Share') && Capacitor.isPluginAvailable('Filesystem');

export function canShareFile(file: File): boolean {
  return Capacitor.isNativePlatform() ? appCanShare() : !!navigator.canShare?.({ files: [file] });
}

export function canShareText(): boolean {
  return Capacitor.isNativePlatform() ? Capacitor.isPluginAvailable('Share') : !!navigator.share;
}

export async function shareText(text: string): Promise<void> {
  if (!Capacitor.isNativePlatform()) return navigator.share({ text });
  const { Share } = await import('@capacitor/share');
  await Share.share({ text });
}

const base64 = (file: File) => new Promise<string>((ok, fail) => {
  const r = new FileReader();
  r.onload = () => ok((r.result as string).split(',')[1]);
  r.onerror = () => fail(r.error);
  r.readAsDataURL(file);
});

export async function shareFiles(files: File[], text?: string): Promise<void> {
  if (!Capacitor.isNativePlatform()) return navigator.share(text ? { files, text } : { files });
  const [{ Filesystem, Directory }, { Share }] = await Promise.all([import('@capacitor/filesystem'), import('@capacitor/share')]);
  const saved = await Promise.all(files.map(async (f) => Filesystem.writeFile({ path: f.name, data: await base64(f), directory: Directory.Cache })));
  await Share.share({ text, files: saved.map((x) => x.uri) });
}
