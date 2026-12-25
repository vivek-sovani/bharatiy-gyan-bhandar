const text = (s: string) => new TextEncoder().encode(s);

// PDF strings outside plain Latin are written as UTF-16 in hex.
const utf16 = (s: string) => `<FEFF${Array.from({ length: s.length }, (_, i) => s.charCodeAt(i).toString(16).padStart(4, '0')).join('')}>`;

const jpeg = (canvas: HTMLCanvasElement) => new Promise<Uint8Array>((done, fail) => {
  canvas.toBlob(async (b) => (b ? done(new Uint8Array(await b.arrayBuffer())) : fail(new Error('no picture'))), 'image/jpeg', 0.92);
});

// A PDF can hold JPEG pictures as they are, so one picture a page needs no library.
export async function picturesPdf(canvases: HTMLCanvasElement[], title: string): Promise<Blob> {
  const pictures = await Promise.all(canvases.map(jpeg));
  const parts: Uint8Array[] = [];
  const offsets: number[] = [];
  let size = 0;
  const add = (...chunks: (string | Uint8Array)[]) => {
    for (const c of chunks) { const bytes = typeof c === 'string' ? text(c) : c; parts.push(bytes); size += bytes.length; }
  };
  const object = (id: number, ...body: (string | Uint8Array)[]) => { offsets[id] = size; add(`${id} 0 obj\n`, ...body, '\nendobj\n'); };

  add('%PDF-1.4\n', new Uint8Array([37, 226, 227, 207, 211, 10]));
  object(1, '<< /Type /Catalog /Pages 2 0 R >>');
  object(2, `<< /Type /Pages /Count ${canvases.length} /Kids [${canvases.map((_, i) => `${4 + i * 3} 0 R`).join(' ')}] >>`);
  object(3, `<< /Title ${utf16(title)} >>`);
  canvases.forEach((canvas, i) => {
    const id = 4 + i * 3;
    const w = 576;
    const h = Math.round((w * canvas.height) / canvas.width);
    const paint = `q ${w} 0 0 ${h} 0 0 cm /P Do Q`;
    object(id, `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${w} ${h}] /Resources << /XObject << /P ${id + 2} 0 R >> >> /Contents ${id + 1} 0 R >>`);
    object(id + 1, `<< /Length ${paint.length} >>\nstream\n${paint}\nendstream`);
    object(id + 2, `<< /Type /XObject /Subtype /Image /Width ${canvas.width} /Height ${canvas.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${pictures[i].length} >>\nstream\n`, pictures[i], '\nendstream');
  });
  const start = size;
  add(`xref\n0 ${offsets.length}\n0000000000 65535 f \n`, ...offsets.slice(1).map((o) => `${String(o).padStart(10, '0')} 00000 n \n`));
  add(`trailer\n<< /Size ${offsets.length} /Root 1 0 R /Info 3 0 R >>\nstartxref\n${start}\n%%EOF\n`);
  return new Blob(parts as BlobPart[], { type: 'application/pdf' });
}
