// app/admin/edit-product/[id]/page.tsx

"use client";

import { use, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Gilda_Display, Libre_Franklin } from "next/font/google";
import { useAdmin } from "../../../../lib/hooks/useAdmin";
import { createClient } from "../../../../lib/supabase/client";
import { Product } from "../../../../lib/supabase/products";
import RichTextEditor from "../../../components/RichTextEditor";

const gilda = Gilda_Display({ subsets: ["latin"], weight: "400" });
const libre = Libre_Franklin({ subsets: ["latin"], weight: ["400"] });

export default function EditProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { isAdmin, loading: adminLoading } = useAdmin();
  const router = useRouter();
  const [product, setProduct] = useState<Product | null>(null);
  
  const [formData, setFormData] = useState({
    slug: "",
    title: "",
    price: "",
    category: "invitations" as "invitations" | "save-the-dates" | "bundles",
    description: "",
    formatted_description: "",
    meta_title: "",
    meta_description: "",
    meta_keywords: "",
    in_stock: true,
  });
  
  const [thumbFile, setThumbFile] = useState<File | null>(null);
  const [thumbAlt, setThumbAlt] = useState("");
  const [imageFiles, setImageFiles] = useState<File[]>([]);
  const [imageAlts, setImageAlts] = useState<string[]>([]);
  const [pdfFile, setPdfFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!adminLoading && !isAdmin) {
      router.push("/");
      return;
    }

    if (isAdmin) {
      fetchProduct();
    }
  }, [isAdmin, adminLoading, id]);

  const fetchProduct = async () => {
    const supabase = createClient();
    const { data, error } = await supabase
      .from("products")
      .select("*")
      .eq("id", id)
      .single();

    if (error || !data) {
      alert("Product not found");
      router.push("/api/admin");
      return;
    }

    setProduct(data);
    setFormData({
      slug: data.slug,
      title: data.title,
      price: data.price.toString(),
      category: data.category,
      description: data.description,
      formatted_description: data.formatted_description || "",
      meta_title: data.meta_title || data.title,
      meta_description: data.meta_description || "",
      meta_keywords: data.meta_keywords || "",
      in_stock: data.in_stock !== undefined ? data.in_stock : true,
    });
    
    if (data.image_alt_texts && data.image_alt_texts.length > 0) {
      setThumbAlt(data.image_alt_texts[0]);
    }
    
    setLoading(false);
  };

  const uploadFile = async (
    file: File,
    type: "pdf" | "image",
    slug: string
  ): Promise<string> => {
    const formData = new FormData();
    formData.append("file", file);
    formData.append("type", type);
    formData.append("slug", slug);

    const response = await fetch("/api/admin/upload", {
      method: "POST",
      body: formData,
    });

    if (!response.ok) {
      const data = await response.json();
      throw new Error(data.error || "Upload failed");
    }

    const data = await response.json();
    return data.url;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setUploading(true);

    try {
      let thumbUrl = product?.thumb;
      let imageUrls = product?.images || [];
      let altTexts = product?.image_alt_texts || [];
      let pdfUrl = product?.pdf_url;

      // Upload new thumbnail if provided
      if (thumbFile) {
        setUploadProgress("Uploading new thumbnail...");
        thumbUrl = await uploadFile(thumbFile, "image", formData.slug);
        imageUrls = [thumbUrl, ...imageUrls.slice(1)];
        altTexts = [thumbAlt || formData.title, ...altTexts.slice(1)];
      } else if (thumbAlt && altTexts.length > 0) {
        // Update alt text for existing thumbnail
        altTexts[0] = thumbAlt;
      }

      // Upload additional images if provided
      if (imageFiles.length > 0) {
        setUploadProgress(`Uploading images...`);
        const newImageUrls = [imageUrls[0]]; // Keep first image (thumbnail)
        const newAltTexts = [altTexts[0]];
        
        for (let i = 0; i < imageFiles.length; i++) {
          setUploadProgress(`Uploading images (${i + 1}/${imageFiles.length})...`);
          const url = await uploadFile(imageFiles[i], "image", formData.slug);
          newImageUrls.push(url);
          newAltTexts.push(imageAlts[i] || `${formData.title} - Image ${i + 2}`);
        }
        
        imageUrls = newImageUrls;
        altTexts = newAltTexts;
      }

      // Upload new PDF if provided
      if (pdfFile) {
        setUploadProgress("Uploading PDF...");
        pdfUrl = await uploadFile(pdfFile, "pdf", formData.slug);
      }

      // Update product
      setUploadProgress("Updating product...");
      const response = await fetch("/api/admin/products", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id,
          slug: formData.slug,
          title: formData.title,
          price: parseFloat(formData.price),
          category: formData.category,
          thumb: thumbUrl,
          images: imageUrls,
          description: formData.description,
          formatted_description: formData.formatted_description,
          meta_title: formData.meta_title,
          meta_description: formData.meta_description,
          meta_keywords: formData.meta_keywords,
          image_alt_texts: altTexts,
          in_stock: formData.in_stock,
          pdf_url: pdfUrl,
        }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || "Failed to update product");
      }

      alert("Product updated successfully!");
      router.push("/api/admin");
    } catch (err: any) {
      console.error("Error:", err);
      setError(err.message || "Failed to update product");
      setUploading(false);
      setUploadProgress("");
    }
  };

  if (adminLoading || loading) {
    return (
      <div className="bg-[#F8F6F2] min-h-screen flex items-center justify-center">
        <p className={`${libre.className} text-[#181818]/70`}>Loading...</p>
      </div>
    );
  }

  return (
    <main className="bg-[#F8F6F2] text-[#181818] min-h-screen">
      <section className="bg-[#2F3A2E] text-white">
        <div className="max-w-4xl mx-auto px-6 md:px-10 py-8">
          <Link
            href="/api/admin"
            className={`${libre.className} text-white/80 hover:text-white text-sm flex items-center gap-2 mb-4`}
          >
            <span className="text-lg">←</span> Back to Admin
          </Link>
          <h1 className={`${gilda.className} text-3xl md:text-4xl`}>Edit Product</h1>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-6 md:px-10 py-10">
        <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-md p-8 space-y-8">
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-md p-4">
              <p className={`${libre.className} text-red-800 text-sm`}>{error}</p>
            </div>
          )}
            {uploading && (
        <div className="bg-blue-50 border border-blue-200 rounded-md p-4">
          <p className={`${libre.className} text-blue-800 text-sm`}>{uploadProgress}</p>
        </div>
      )}

      {/* Current Thumbnail Preview */}
      {product?.thumb && !thumbFile && (
        <div className="bg-gray-50 p-4 rounded-lg">
          <label className={`${libre.className} block text-sm font-medium mb-2`}>
            Current Thumbnail
          </label>
          <img 
            src={product.thumb} 
            alt={product.image_alt_texts?.[0] || product.title} 
            className="w-32 h-32 object-cover rounded shadow-md" 
          />
          <p className={`${libre.className} text-xs text-gray-600 mt-2`}>
            Current alt text: {product.image_alt_texts?.[0] || 'Not set'}
          </p>
        </div>
      )}

      {/* Basic Information */}
      <div className="space-y-6">
        <h2 className={`${gilda.className} text-2xl border-b pb-2`}>Basic Information</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className={`${libre.className} block text-sm font-medium mb-2`}>
              Product Title *
            </label>
            <input
              type="text"
              required
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              className={`${libre.className} w-full px-4 py-2 border border-[#DDD] rounded-md focus:outline-none focus:ring-2 focus:ring-[#2F3A2E]`}
            />
          </div>

          <div>
            <label className={`${libre.className} block text-sm font-medium mb-2`}>
              URL Slug *
            </label>
            <input
              type="text"
              required
              value={formData.slug}
              onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
              className={`${libre.className} w-full px-4 py-2 border border-[#DDD] rounded-md focus:outline-none focus:ring-2 focus:ring-[#2F3A2E]`}
            />
          </div>

          <div>
            <label className={`${libre.className} block text-sm font-medium mb-2`}>
              Price ($) *
            </label>
            <input
              type="number"
              required
              min="0"
              step="0.01"
              value={formData.price}
              onChange={(e) => setFormData({ ...formData, price: e.target.value })}
              className={`${libre.className} w-full px-4 py-2 border border-[#DDD] rounded-md focus:outline-none focus:ring-2 focus:ring-[#2F3A2E]`}
            />
          </div>

          <div>
            <label className={`${libre.className} block text-sm font-medium mb-2`}>
              Category *
            </label>
            <select
              required
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value as any })}
              className={`${libre.className} w-full px-4 py-2 border border-[#DDD] rounded-md focus:outline-none focus:ring-2 focus:ring-[#2F3A2E]`}
            >
              <option value="invitations">Invitations</option>
              <option value="save-the-dates">Save the Dates</option>
              <option value="bundles">Bundles</option>
            </select>
          </div>

          <div className="md:col-span-2 flex items-center gap-3">
            <input
              type="checkbox"
              id="in_stock"
              checked={formData.in_stock}
              onChange={(e) => setFormData({ ...formData, in_stock: e.target.checked })}
              className="w-4 h-4 rounded border-[#DDD]"
            />
            <label htmlFor="in_stock" className={`${libre.className} text-sm font-medium`}>
              In Stock
            </label>
          </div>
        </div>
      </div>

      {/* Product Description */}
      <div className="space-y-6">
        <h2 className={`${gilda.className} text-2xl border-b pb-2`}>Product Description</h2>
        
        <div>
          <label className={`${libre.className} block text-sm font-medium mb-2`}>
            Short Description *
          </label>
          <textarea
            required
            rows={3}
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            className={`${libre.className} w-full px-4 py-2 border border-[#DDD] rounded-md focus:outline-none focus:ring-2 focus:ring-[#2F3A2E]`}
            maxLength={200}
          />
          <p className={`${libre.className} text-xs text-[#181818]/60 mt-1`}>
            {formData.description.length}/200 characters
          </p>
        </div>

        <div>
          <label className={`${libre.className} block text-sm font-medium mb-2`}>
            Detailed Description (with formatting)
          </label>
          <RichTextEditor
            value={formData.formatted_description}
            onChange={(value) => setFormData({ ...formData, formatted_description: value })}
          />
        </div>
      </div>

      {/* SEO Settings */}
      <div className="space-y-6">
        <h2 className={`${gilda.className} text-2xl border-b pb-2`}>SEO Optimization</h2>
        
        <div>
          <label className={`${libre.className} block text-sm font-medium mb-2`}>
            Meta Title
          </label>
          <input
            type="text"
            value={formData.meta_title}
            onChange={(e) => setFormData({ ...formData, meta_title: e.target.value })}
            className={`${libre.className} w-full px-4 py-2 border border-[#DDD] rounded-md focus:outline-none focus:ring-2 focus:ring-[#2F3A2E]`}
            maxLength={60}
          />
          <p className={`${libre.className} text-xs mt-1 ${
            formData.meta_title.length > 60 ? 'text-red-600' : 
            formData.meta_title.length > 50 ? 'text-orange-600' : 
            'text-[#181818]/60'
          }`}>
            {formData.meta_title.length}/60 characters
          </p>
        </div>

        <div>
          <label className={`${libre.className} block text-sm font-medium mb-2`}>
            Meta Description
          </label>
          <textarea
            rows={3}
            value={formData.meta_description}
            onChange={(e) => setFormData({ ...formData, meta_description: e.target.value })}
            className={`${libre.className} w-full px-4 py-2 border border-[#DDD] rounded-md focus:outline-none focus:ring-2 focus:ring-[#2F3A2E]`}
            maxLength={160}
          />
          <p className={`${libre.className} text-xs mt-1 ${
            formData.meta_description.length > 160 ? 'text-red-600' : 
            formData.meta_description.length > 150 ? 'text-orange-600' : 
            'text-[#181818]/60'
          }`}>
            {formData.meta_description.length}/160 characters
          </p>
        </div>

        <div>
          <label className={`${libre.className} block text-sm font-medium mb-2`}>
            Keywords (comma-separated)
          </label>
          <input
            type="text"
            value={formData.meta_keywords}
            onChange={(e) => setFormData({ ...formData, meta_keywords: e.target.value })}
            className={`${libre.className} w-full px-4 py-2 border border-[#DDD] rounded-md focus:outline-none focus:ring-2 focus:ring-[#2F3A2E]`}
          />
        </div>
      </div>

      {/* Images */}
      <div className="space-y-6">
        <h2 className={`${gilda.className} text-2xl border-b pb-2`}>Update Images</h2>
        
        <div>
          <label className={`${libre.className} block text-sm font-medium mb-2`}>
            New Thumbnail Image (Optional - leave empty to keep current)
          </label>
          <input
            type="file"
            accept="image/*"
            onChange={(e) => setThumbFile(e.target.files?.[0] || null)}
            className={`${libre.className} w-full px-4 py-2 border border-[#DDD] rounded-md`}
          />
          {(thumbFile || product?.thumb) && (
            <div className="mt-3">
              <label className={`${libre.className} block text-sm font-medium mb-2`}>
                Thumbnail Alt Text
              </label>
              <input
                type="text"
                value={thumbAlt}
                onChange={(e) => setThumbAlt(e.target.value)}
                className={`${libre.className} w-full px-4 py-2 border border-[#DDD] rounded-md focus:outline-none focus:ring-2 focus:ring-[#2F3A2E]`}
                placeholder={`e.g., ${formData.title} - Main Image`}
              />
            </div>
          )}
        </div>

        <div>
          <label className={`${libre.className} block text-sm font-medium mb-2`}>
            Replace Gallery Images (Optional - uploads will replace existing gallery)
          </label>
          <input
            type="file"
            multiple
            accept="image/*"
            onChange={(e) => {
              const files = Array.from(e.target.files || []);
              setImageFiles(files);
              setImageAlts(new Array(files.length).fill(''));
            }}
            className={`${libre.className} w-full px-4 py-2 border border-[#DDD] rounded-md`}
          />
          
          {imageFiles.length > 0 && (
            <div className="mt-4 space-y-3">
              <p className={`${libre.className} text-sm font-medium`}>
                Alt text for new images:
              </p>
              {imageFiles.map((file, index) => (
                <div key={index} className="flex gap-3 items-center bg-gray-50 p-3 rounded">
                  <span className={`${libre.className} text-sm w-32 truncate text-gray-600`}>
                    {index + 2}. {file.name}
                  </span>
                  <input
                    type="text"
                    value={imageAlts[index] || ''}
                    onChange={(e) => {
                      const newAlts = [...imageAlts];
                      newAlts[index] = e.target.value;
                      setImageAlts(newAlts);
                    }}
                    className={`${libre.className} flex-1 px-4 py-2 border border-[#DDD] rounded-md focus:outline-none focus:ring-2 focus:ring-[#2F3A2E]`}
                    placeholder={`Alt text for image ${index + 2}`}
                  />
                </div>
              ))}
            </div>
          )}
        </div>

        <div>
          <label className={`${libre.className} block text-sm font-medium mb-2`}>
            New PDF File (Optional - leave empty to keep current)
          </label>
          <input
            type="file"
            accept=".pdf"
            onChange={(e) => setPdfFile(e.target.files?.[0] || null)}
            className={`${libre.className} w-full px-4 py-2 border border-[#DDD] rounded-md`}
          />
          {product?.pdf_url && !pdfFile && (
            <p className={`${libre.className} text-xs text-green-600 mt-1`}>
              Current PDF: {product.pdf_url.split('/').pop()}
            </p>
          )}
          {pdfFile && (
            <p className={`${libre.className} text-xs text-blue-600 mt-1`}>
              New PDF selected: {pdfFile.name}
            </p>
          )}
        </div>
      </div>

      {/* Submit Buttons */}
      <div className="flex gap-3 pt-6 border-t">
        <button
          type="submit"
          disabled={uploading}
          className={`${libre.className} flex-1 bg-[#2F3A2E] text-white px-6 py-3 rounded-md hover:bg-[#3b4a3b] transition disabled:opacity-50 disabled:cursor-not-allowed font-medium`}
        >
          {uploading ? uploadProgress : "Update Product"}
        </button>
        <button
          type="button"
          onClick={() => router.push('/api/admin')}
          disabled={uploading}
          className={`${libre.className} px-6 py-3 border border-[#DDD] rounded-md hover:bg-[#F8F6F2] transition disabled:opacity-50`}
        >
          Cancel
        </button>
      </div>
    </form>
  </section>
</main>
);
}