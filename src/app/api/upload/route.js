import { writeFile } from 'fs/promises';
import path from 'path';
import { NextResponse } from 'next/server';

const dummyDatabase = [];

export async function POST(req) {
  const formData = await req.formData();
  const file = formData.get('file');

  if (!file) {
    return NextResponse.json({ message: 'No file uploaded' }, { status: 400 });
  }

  const buffer = Buffer.from(await file.arrayBuffer());
  const filename = file.name.replaceAll(' ', '_');
  const uploadPath = path.join(process.cwd(), 'public', 'uploads', filename);

  await writeFile(uploadPath, buffer);

  const fileUrl = `/uploads/${filename}`;

  dummyDatabase.push({
    filename,
    type: file.type,
    url: fileUrl,
  });

  console.log('Dummy DB:', dummyDatabase);

  return NextResponse.json({ message: 'Image uploaded successfully!' });
}
