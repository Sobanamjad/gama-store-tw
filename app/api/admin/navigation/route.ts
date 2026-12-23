import { NextResponse } from 'next/server';
import { auth } from '@/lib/auth';
import fs from 'fs';
import path from 'path';

export async function GET() {
  try {
    const session = await auth();
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { prisma } = await import('@/lib/prisma');
    const items = await prisma.navigationItem.findMany({
      orderBy: { order: 'asc' },
    });

    return NextResponse.json(items);
  } catch (error) {
    console.error('Error fetching navigation:', error);
    return NextResponse.json({ error: 'Failed to fetch navigation' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const session = await auth();
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { label, href, parentId, order } = body;

    const { prisma } = await import('@/lib/prisma');
    const item = await prisma.navigationItem.create({
      data: {
        label,
        href: href || null,
        parentId: parentId || null,
        order: order || 0,
      },
    });

    // Auto-create a placeholder page for new internal routes
    if (href && href.startsWith('/') && href.length > 1) {
      const slug = href.replace(/^\//, '').split('/')[0];
      if (slug) {
        const appDir = path.join(process.cwd(), 'app');
        const pageDir = path.join(appDir, slug);
        const pagePath = path.join(pageDir, 'page.tsx');
        if (!fs.existsSync(pagePath)) {
          fs.mkdirSync(pageDir, { recursive: true });
          const pageContent = `import Header from '@/components/StandardHeader';
import Footer from '@/components/Footer';

export default function Page() {
  return (
    <>
      <Header />
      <div style={{ padding: '120px 32px', textAlign: 'center' }}>
        <h1>Coming Soon</h1>
        <p>This page is under construction.</p>
      </div>
      <Footer />
    </>
  );
}
`;
          fs.writeFileSync(pagePath, pageContent, 'utf-8');
          console.log('Auto-created page:', pagePath);
        }
      }
    }

    return NextResponse.json(item);
  } catch (error) {
    console.error('Error creating navigation item:', error);
    return NextResponse.json({ error: 'Failed to create navigation item' }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  try {
    const session = await auth();
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await request.json();
    const { id, label, href, parentId, order } = body;

    const { prisma } = await import('@/lib/prisma');
    const item = await prisma.navigationItem.update({
      where: { id },
      data: {
        label,
        href: href || null,
        parentId: parentId || null,
        order: order || 0,
      },
    });

    return NextResponse.json(item);
  } catch (error) {
    console.error('Error updating navigation item:', error);
    return NextResponse.json({ error: 'Failed to update navigation item' }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    const session = await auth();
    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json({ error: 'ID is required' }, { status: 400 });
    }

    const { prisma } = await import('@/lib/prisma');
    await prisma.navigationItem.delete({
      where: { id },
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error deleting navigation item:', error);
    return NextResponse.json({ error: 'Failed to delete navigation item' }, { status: 500 });
  }
}
