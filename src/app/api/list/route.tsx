import fs from 'fs';
import path from 'path';
import { NextResponse } from 'next/server';


export async function GET() {
  const dir = path.join(process.cwd(), 'public/images/events');
  const files = fs.readdirSync(dir);
  const images = files.filter((name) =>
    name.match(/\.(jpg|jpeg|png|webp)$/i)
  );

  return NextResponse.json(images);
}