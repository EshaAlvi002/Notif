// lib/supabase/products.ts

import { createClient } from './client';

export type Product = {
  id: string;
  slug: string;
  title: string;
  price: number;
  category: "invitations" | "save-the-dates" | "bundles";
  thumb: string;
  images: string[];
  description: string;
  formatted_description?: string; // Rich text HTML
  meta_title?: string;
  meta_description?: string;
  meta_keywords?: string;
  image_alt_texts?: string[];
  in_stock?: boolean;
  pdf_url: string | null;
  created_at: string;
  updated_at: string;
};

export async function getProducts(): Promise<Product[]> {
  const supabase = createClient();
  
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching products:', error);
    return [];
  }

  return data || [];
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  const supabase = createClient();
  
  const { data, error } = await supabase
    .from('products')
    .select('*')
    .eq('slug', slug)
    .single();

  if (error) {
    console.error('Error fetching product:', error);
    return null;
  }

  return data;
}