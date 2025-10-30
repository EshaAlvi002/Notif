// app/api/admin/upload/route.ts (CORRECTED VERSION)

import { createRouteHandlerClient } from '@supabase/auth-helpers-nextjs';
import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';

async function isAdmin(supabase: any, userId: string) {
  const { data } = await supabase
    .from('admins')
    .select('*')
    .eq('id', userId)
    .single();
  return !!data;
}

async function compressImageServer(buffer: Buffer, maxWidth: number = 1200): Promise<Buffer> {
  const sharp = require('sharp');
  
  const image = sharp(buffer);
  const metadata = await image.metadata();
  
  // Determine optimal quality based on image size
  const quality = metadata.width && metadata.width > 2000 ? 80 : 85;
  
  return await sharp(buffer)
    .resize(maxWidth, null, {
      withoutEnlargement: true,
      fit: 'inside',
    })
    .jpeg({ 
      quality,
      progressive: true, // Progressive loading
      mozjpeg: true, // Better compression
    })
    .toBuffer();
}

async function compressToWebP(buffer: Buffer, maxWidth: number = 1200): Promise<Buffer> {
  const sharp = require('sharp');
  
  return await sharp(buffer)
    .resize(maxWidth, null, {
      withoutEnlargement: true,
      fit: 'inside',
    })
    .webp({ 
      quality: 85,
      effort: 6,
    })
    .toBuffer();
}

export async function POST(request: Request) {
  const supabase = createRouteHandlerClient({ cookies });

  try {
    const {
      data: { session },
    } = await supabase.auth.getSession();

    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    if (!(await isAdmin(supabase, session.user.id))) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    const formData = await request.formData();
    const file = formData.get('file') as File;
    const type = formData.get('type') as string;
    const slug = formData.get('slug') as string;

    if (!file || !type || !slug) {
      return NextResponse.json(
        { error: 'Missing file, type, or slug' },
        { status: 400 }
      );
    }

    const bucket = type === 'pdf' ? 'product-pdfs' : 'product-images';
    const fileExt = file.name.split('.').pop();
    
    let fileName: string;
    // FIX: Remove type annotation, let TypeScript infer
    let fileBuffer: Buffer = Buffer.from(await file.arrayBuffer());

    if (type === 'image') {
      try {
        fileBuffer = await compressImageServer(fileBuffer);
      } catch (error) {
        console.error('Image compression failed:', error);
      }
      fileName = `${slug}-${Date.now()}.jpg`;
    } else {
      fileName = `${slug}.${fileExt}`;
    }

    const { data, error } = await supabase.storage
      .from(bucket)
      .upload(fileName, fileBuffer, {
        contentType: type === 'pdf' ? 'application/pdf' : 'image/jpeg',
        upsert: true,
        cacheControl: '31536000',
      });

    if (error) {
      console.error('Upload error:', error);
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    const {
      data: { publicUrl },
    } = supabase.storage.from(bucket).getPublicUrl(fileName);

    return NextResponse.json({
      success: true,
      url: publicUrl,
      fileName,
    });
  } catch (error: any) {
    console.error('Error:', error);
    return NextResponse.json(
      { error: error.message || 'Internal server error' },
      { status: 500 }
    );
  }
}