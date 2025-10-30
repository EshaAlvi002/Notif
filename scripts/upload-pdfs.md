# Uploading Product PDFs to Supabase

1. Go to your Supabase Dashboard → Storage
2. Navigate to the `product-pdfs` bucket
3. Upload your PDF files with names matching your product slugs:
   - `classic-invitation.pdf`
   - `classic-invitation-2.pdf`
   - `classic-invitation-3.pdf`
   - etc.

4. After uploading, the public URLs will be:
   `https://kzailbmfqldmplmplrqh.supabase.co/storage/v1/object/public/product-pdfs/[filename].pdf`

5. These URLs are automatically stored in your products table when you run the seed script.