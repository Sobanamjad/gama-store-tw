import { NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import { writeFile, mkdir } from 'fs/promises';
import { existsSync } from 'fs';
import path from 'path';

const ALLOWED_TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
const MAX_SIZE = 5 * 1024 * 1024; // 5MB

function sanitizeFilename(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9.\-_]/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

async function updateManifest(newPath: string) {
  try {
    const manifestPath = path.join(process.cwd(), 'lib', 'image-manifest.json');
    const { readFile, writeFile: wf } = await import('fs/promises');
    const existing: string[] = JSON.parse(await readFile(manifestPath, 'utf-8'));
    if (!existing.includes(newPath)) {
      existing.push(newPath);
      existing.sort();
      await wf(manifestPath, JSON.stringify(existing, null, 2));
    }
  } catch {
    // manifest update failure is non-fatal
  }
}

export async function POST(request: Request) {
  try {
    const session = await auth();
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const formData = await request.formData();
    const file = formData.get('file') as File | null;

    if (!file) return NextResponse.json({ error: 'No file provided' }, { status: 400 });
    if (!ALLOWED_TYPES.includes(file.type)) {
      return NextResponse.json({ error: 'Only JPG, PNG, WebP, GIF allowed' }, { status: 400 });
    }
    if (file.size > MAX_SIZE) {
      return NextResponse.json({ error: 'File too large (max 5MB)' }, { status: 400 });
    }

    const filename = sanitizeFilename(file.name);
    const imagesDir = path.join(process.cwd(), 'public', 'assets', 'images');

    if (!existsSync(imagesDir)) {
      await mkdir(imagesDir, { recursive: true });
    }

    // Avoid overwriting — append timestamp if file exists
    const ext = path.extname(filename);
    const base = path.basename(filename, ext);
    const ts = Date.now();
    const finalName = existsSync(path.join(imagesDir, filename))
      ? `${base}-${ts}${ext}`
      : filename;

    const buffer = Buffer.from(await file.arrayBuffer());
    await writeFile(path.join(imagesDir, finalName), buffer);

    const publicPath = `/assets/images/${finalName}`;
    await updateManifest(publicPath);

    return NextResponse.json({ path: publicPath, name: finalName });
  } catch (error) {
    console.error('Upload error:', error);
    return NextResponse.json({ error: 'Upload failed' }, { status: 500 });
  }
}
