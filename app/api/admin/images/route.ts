import { NextResponse } from 'next/server';
import { auth } from '@/lib/auth';

// Static list generated at build time — works on Vercel too
// To add new images: upload to public/assets/images and redeploy
import imageManifest from '@/lib/image-manifest.json';

export async function GET() {
  try {
    const session = await auth();
    if (!session) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    return NextResponse.json(imageManifest);
  } catch (error) {
    console.error('Images GET error:', error);
    return NextResponse.json({ error: 'Failed' }, { status: 500 });
  }
}
