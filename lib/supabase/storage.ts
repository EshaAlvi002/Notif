import { createClient } from './client';

// Compress and resize image before upload
async function compressImage(file: File, maxWidth: number = 1200): Promise<Blob> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = (event) => {
      const img = new Image();
      img.src = event.target?.result as string;
      img.onload = () => {
        const canvas = document.createElement('canvas');
        let width = img.width;
        let height = img.height;

        // Calculate new dimensions
        if (width > maxWidth) {
          height = (height * maxWidth) / width;
          width = maxWidth;
        }

        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext('2d');
        ctx?.drawImage(img, 0, 0, width, height);

        canvas.toBlob(
          (blob) => {
            if (blob) {
              resolve(blob);
            } else {
              reject(new Error('Canvas to Blob conversion failed'));
            }
          },
          'image/jpeg',
          0.85 // 85% quality
        );
      };
      img.onerror = reject;
    };
    reader.onerror = reject;
  });
}

export async function uploadImageToSupabase(
  file: File,
  folder: string = 'products'
): Promise<string> {
  const supabase = createClient();

  try {
    // Compress image before upload
    const compressedBlob = await compressImage(file);

    // Generate unique filename
    const fileExt = file.name.split('.').pop();
    const fileName = `${folder}/${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`;

    // Upload to Supabase Storage
    const { data, error } = await supabase.storage
      .from('product-images')
      .upload(fileName, compressedBlob, {
        cacheControl: '31536000', // 1 year cache
        upsert: false,
      });

    if (error) throw error;

    // Get public URL
    const {
      data: { publicUrl },
    } = supabase.storage.from('product-images').getPublicUrl(data.path);

    return publicUrl;
  } catch (error) {
    console.error('Error uploading image:', error);
    throw new Error('Failed to upload image');
  }
}

export async function uploadPDFToSupabase(
  file: File,
  fileName: string
): Promise<string> {
  const supabase = createClient();

  try {
    const fileExt = file.name.split('.').pop();
    const fullFileName = `${fileName}.${fileExt}`;

    const { data, error } = await supabase.storage
      .from('product-pdfs')
      .upload(fullFileName, file, {
        cacheControl: '31536000',
        upsert: true, // Allow overwriting existing files
      });

    if (error) throw error;

    const {
      data: { publicUrl },
    } = supabase.storage.from('product-pdfs').getPublicUrl(data.path);

    return publicUrl;
  } catch (error) {
    console.error('Error uploading PDF:', error);
    throw new Error('Failed to upload PDF');
  }
}

export async function deleteImageFromSupabase(url: string): Promise<void> {
  const supabase = createClient();

  try {
    // Extract path from URL
    const path = url.split('/product-images/')[1];
    
    if (!path) {
      throw new Error('Invalid image URL');
    }

    const { error } = await supabase.storage
      .from('product-images')
      .remove([path]);

    if (error) throw error;
  } catch (error) {
    console.error('Error deleting image:', error);
    throw new Error('Failed to delete image');
  }
}

export async function deletePDFFromSupabase(url: string): Promise<void> {
  const supabase = createClient();

  try {
    const path = url.split('/product-pdfs/')[1];
    
    if (!path) {
      throw new Error('Invalid PDF URL');
    }

    const { error } = await supabase.storage
      .from('product-pdfs')
      .remove([path]);

    if (error) throw error;
  } catch (error) {
    console.error('Error deleting PDF:', error);
    throw new Error('Failed to delete PDF');
  }
}

// Helper to generate optimized image URLs using Supabase's transformation API
export function getOptimizedImageUrl(
  url: string,
  options: {
    width?: number;
    height?: number;
    quality?: number;
    format?: 'webp' | 'jpeg' | 'png';
  } = {}
): string {
  const { width = 800, quality = 85, format = 'webp' } = options;

  // Supabase Storage transformation syntax
  // Format: /render/image/authenticated/{bucket}/{path}?width=800&quality=85
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  
  if (!url.includes(supabaseUrl || '')) {
    return url; // Return original if not a Supabase URL
  }

  const path = url.split('/product-images/')[1];
  
  if (!path) return url;

  // Note: Supabase doesn't have built-in image transformation like Cloudflare
  // For production, you might want to use a service like imgix or create your own transformation API
  // For now, we'll return the original URL
  return url;
}