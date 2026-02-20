import { NextResponse } from 'next/server';
import { verify } from 'jsonwebtoken';
import { prisma } from '@/lib/prisma';
import { writeFile, unlink, mkdir } from 'fs/promises';
import path from 'path';

const ALLOWED_TYPES = ['image/jpeg', 'image/jpg', 'image/png'];
const ALLOWED_EXTENSIONS = ['.jpg', '.jpeg', '.png'];
const MAX_SIZE_BYTES = 5 * 1024 * 1024; // 5MB

function getExtension(filename: string): string {
  const ext = path.extname(filename).toLowerCase();
  return ALLOWED_EXTENSIONS.includes(ext) ? ext : '.png';
}

export async function POST(req: Request) {
  const secret = process.env.NEXTAUTH_SECRET || 'your-secret-key';

  try {
    const authHeader = req.headers.get('authorization');
    const token = authHeader?.split(' ')[1];

    if (!token) {
      return NextResponse.json({ message: 'Unauthorized' }, { status: 401 });
    }

    let decodedToken: { id: string };
    try {
      decodedToken = verify(token, secret) as { id: string };
    } catch (jwtError) {
      console.error('JWT Verification Error:', jwtError);
      return NextResponse.json({ message: 'Invalid token' }, { status: 401 });
    }

    const userId = decodedToken.id;

    const formData = await req.formData();
    const file = formData.get('avatar') as File | null;

    if (!file || !(file instanceof File)) {
      return NextResponse.json({ message: 'No avatar file provided' }, { status: 400 });
    }

    if (!ALLOWED_TYPES.includes(file.type)) {
      return NextResponse.json(
        { message: 'Only JPEG, JPG and PNG images are allowed' },
        { status: 400 }
      );
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    if (buffer.length > MAX_SIZE_BYTES) {
      return NextResponse.json(
        { message: 'File size must be 5MB or less' },
        { status: 400 }
      );
    }

    const ext = getExtension(file.name);
    const filename = `${userId}_${Date.now()}${ext}`;
    const uploadDir = path.join(process.cwd(), 'public', 'avatars');
    const filePath = path.join(uploadDir, filename);
    const publicPath = `/avatars/${filename}`;

    await mkdir(uploadDir, { recursive: true });

    const existingUser = await prisma.user.findUnique({
      where: { id: userId },
      select: { avatarUrl: true },
    });

    if (existingUser?.avatarUrl?.startsWith('/avatars/')) {
      const oldPath = path.join(process.cwd(), 'public', existingUser.avatarUrl);
      try {
        await unlink(oldPath);
      } catch {
        // ignore if file missing
      }
    }

    await writeFile(filePath, buffer);

    await prisma.user.update({
      where: { id: userId },
      data: { avatarUrl: publicPath },
    });

    return NextResponse.json({ message: 'Avatar uploaded successfully', avatarUrl: publicPath });
  } catch (error) {
    console.error('Avatar upload error:', error);
    return NextResponse.json({ message: 'Failed to upload avatar' }, { status: 500 });
  }
} 