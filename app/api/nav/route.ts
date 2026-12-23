import { NextResponse } from 'next/server';

interface FlatNavItem {
  id: string;
  label: string;
  href: string | null;
  parentId: string | null;
  order: number;
}

export interface NavTreeItem {
  id: string;
  label: string;
  href: string | null;
  parentId: string | null;
  order: number;
  children: NavTreeItem[];
}

function buildTree(items: FlatNavItem[]): NavTreeItem[] {
  const map = new Map<string, NavTreeItem>();
  for (const item of items) {
    map.set(item.id, { ...item, children: [] });
  }

  const roots: NavTreeItem[] = [];
  for (const item of items) {
    const node = map.get(item.id)!;
    if (item.parentId && map.has(item.parentId)) {
      map.get(item.parentId)!.children.push(node);
    } else {
      roots.push(node);
    }
  }

  return roots;
}

export async function GET() {
  try {
    const { prisma } = await import('@/lib/prisma');
    const items = await prisma.navigationItem.findMany({
      orderBy: { order: 'asc' },
    });
    const tree = buildTree(items as FlatNavItem[]);
    return NextResponse.json(tree);
  } catch (error) {
    console.error('Nav GET error:', error);
    return NextResponse.json([], { status: 200 });
  }
}
