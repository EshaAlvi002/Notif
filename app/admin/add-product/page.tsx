// app/admin/add-product/page.tsx

"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Gilda_Display, Libre_Franklin } from "next/font/google";
import { useAdmin } from "../../../lib/hooks/useAdmin";
import RichTextEditor from "../../components/RichTextEditor";

const gilda = Gilda_Display({ subsets: ["latin"], weight: "400" });
const libre = Libre_Franklin({ subsets: ["latin"], weight: ["400"] });

export default function AddProductPage() {
  const { isAdmin, loading: adminLoading } = useAdmin();
  const router = useRouter();
  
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
  const [error, setError] = useState("");

  useEffect(() => {
    if (!adminLoading && !isAdmin) {
      router.push("/");
    }
  }, [isAdmin, adminLoading]);

  // Auto-generate slug from title
  const handleTitleChange = (title: string) => {
    const slug = title
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-')
      .trim();

    setFormData({
      ...formData,
      title,
      slug,
      meta_title: title, // Auto-fill meta title
    });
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
    setUploadProgress("Uploading thumbnail...");

    try {
      // 1. Upload thumbnail
      if (!thumbFile) throw new Error("Thumbnail is required");
      const thumbUrl = await uploadFile(thumbFile, "image", formData.slug);
      const imageUrls: string[] = [thumbUrl];
      const altTexts: string[] = [thumbAlt || formData.title];

      // 2. Upload additional images
      if (imageFiles.length > 0) {
        setUploadProgress(`Uploading images (0/${imageFiles.length})...`);
        for (let i = 0; i < imageFiles.length; i++) {
          setUploadProgress(`Uploading images (${i + 1}/${imageFiles.length})...`);
          const url = await uploadFile(imageFiles[i], "image", formData.slug);
          imageUrls.push(url);
          altTexts.push(imageAlts[i] || `${formData.title} - Image ${i + 2}`);
        }
      }

      // 3. Upload PDF if provided
      let pdfUrl = null;
      if (pdfFile) {
        setUploadProgress("Uploading PDF...");
        pdfUrl = await uploadFile(pdfFile, "pdf", formData.slug);
      }

      // 4. Create product
      setUploadProgress("Creating product...");
      const response = await fetch("/api/admin/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          price: parseFloat(formData.price),
          thumb: thumbUrl,
          images: imageUrls,
          image_alt_texts: altTexts,
          pdf_url: pdfUrl,
        }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || "Failed to create product");
      }

      alert("Product created successfully!");
      router.push("/api/admin");
    } catch (err: any) {
      console.error("Error:", err);
      setError(err.message || "Failed to create product");
      setUploading(false);
      setUploadProgress("");
    }
  };

  if (adminLoading) {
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
          <h1 className={`${gilda.className} text-3xl md:text-4xl`}>Add New Product</h1>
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
                  onChange={(e) => handleTitleChange(e.target.value)}
                  className={`${libre.className} w-full px-4 py-2 border border-[#DDD] rounded-md focus:outline-none focus:ring-2 focus:ring-[#2F3A2E]`}
                  placeholder="Classic Wedding Invitation"
                />
              </div>

              <div>
                <label className={`${libre.className} block text-sm font-medium mb-2`}>
                  URL Slug * (SEO-friendly)
                </label>
                <input
                  type="text"
                  required
                  value={formData.slug}
                  onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                  className={`${libre.className} w-full px-4 py-2 border border-[#DDD] rounded-md focus:outline-none focus:ring-2 focus:ring-[#2F3A2E] bg-gray-50`}
                  placeholder="classic-wedding-invitation"
                />
                <p className={`${libre.className} text-xs text-[#181818]/60 mt-1`}>
                  Auto-generated from title. Format: lowercase-with-hyphens
                </p>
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
                  placeholder="55.00"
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
                Short Description * (for product listings & meta)
              </label>
              <textarea
                required
                rows={3}
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className={`${libre.className} w-full px-4 py-2 border border-[#DDD] rounded-md focus:outline-none focus:ring-2 focus:ring-[#2F3A2E]`}
                placeholder="A brief, compelling description..."
                maxLength={200}
              />
              <p className={`${libre.className} text-xs text-[#181818]/60 mt-1`}>
                {formData.description.length}/200 characters (used in search results)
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
              <p className={`${libre.className} text-xs text-[#181818]/60 mt-1`}>
                Use bold, lists, and headings to make your description engaging
              </p>
            </div>
          </div>

          {/* SEO Settings */}
          <div className="space-y-6">
            <h2 className={`${gilda.className} text-2xl border-b pb-2`}>SEO Optimization</h2>
            
            <div className="bg-blue-50 border border-blue-200 rounded-md p-4">
              <p className={`${libre.className} text-sm text-blue-800`}>
                <strong>SEO Tip:</strong> Optimize these fields to improve search engine rankings and click-through rates.
              </p>
            </div>

            <div>
              <label className={`${libre.className} block text-sm font-medium mb-2`}>
                Meta Title (appears in search results)
              </label>
              <input
                type="text"
                value={formData.meta_title}
                onChange={(e) => setFormData({ ...formData, meta_title: e.target.value })}
                className={`${libre.className} w-full px-4 py-2 border border-[#DDD] rounded-md focus:outline-none focus:ring-2 focus:ring-[#2F3A2E]`}
                placeholder={formData.title || "Product Title for Search Engines"}
                maxLength={60}
              />
              <p className={`${libre.className} text-xs mt-1 ${
                formData.meta_title.length > 60 ? 'text-red-600' : 
                formData.meta_title.length > 50 ? 'text-orange-600' : 
                'text-[#181818]/60'
              }`}>
                {formData.meta_title.length}/60 characters (optimal: 50-60)
              </p>
            </div>

            <div>
              <label className={`${libre.className} block text-sm font-medium mb-2`}>
                Meta Description (appears below title in search)
              </label>
              <textarea
                rows={3}
                value={formData.meta_description}
                onChange={(e) => setFormData({ ...formData, meta_description: e.target.value })}
                className={`${libre.className} w-full px-4 py-2 border border-[#DDD] rounded-md focus:outline-none focus:ring-2 focus:ring-[#2F3A2E]`}
                placeholder="A compelling description that encourages clicks (150-160 characters)"
                maxLength={160}
              />
              <p className={`${libre.className} text-xs mt-1 ${
                formData.meta_description.length > 160 ? 'text-red-600' : 
                formData.meta_description.length > 150 ? 'text-orange-600' : 
                'text-[#181818]/60'
              }`}>
                {formData.meta_description.length}/160 characters (optimal: 150-160)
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
                placeholder="wedding invitation, elegant, classic, printable"
              />
              <p className={`${libre.className} text-xs text-[#181818]/60 mt-1`}>
                5-10 relevant keywords help with search visibility
              </p>
            </div>
          </div>

          {/* Images with Alt Text */}
          <div className="space-y-6">
            <h2 className={`${gilda.className} text-2xl border-b pb-2`}>Images & Media</h2>
            
            <div className="bg-yellow-50 border border-yellow-200 rounded-md p-4">
              <p className={`${libre.className} text-sm text-yellow-800`}>
                <strong>Accessibility & SEO:</strong> Alt text helps screen readers and search engines understand your images.
              </p>
            </div>

            <div>
              <label className={`${libre.className} block text-sm font-medium mb-2`}>
                Thumbnail Image * (Main product image)
              </label>
              <input
                type="file"
                required
                accept="image/*"
                onChange={(e) => setThumbFile(e.target.files?.[0] || null)}
                className={`${libre.className} w-full px-4 py-2 border border-[#DDD] rounded-md`}
              />
              {thumbFile && (
                <div className="mt-3">
                  <label className={`${libre.className} block text-sm font-medium mb-2`}>
                    Alt Text for Thumbnail * (for accessibility & SEO)
                  </label>
                  <input
                    type="text"
                    required
                    value={thumbAlt}
                    onChange={(e) => setThumbAlt(e.target.value)}
                    className={`${libre.className} w-full px-4 py-2 border border-[#DDD] rounded-md focus:outline-none focus:ring-2 focus:ring-[#2F3A2E]`}
                    placeholder={`e.g., ${formData.title || 'Product name'} - elegant wedding invitation design`}
                  />
                  <p className={`${libre.className} text-xs text-[#181818]/60 mt-1`}>
                    Describe the image clearly (helps SEO and accessibility)
                  </p>
                </div>
              )}
            </div>

            <div>
              <label className={`${libre.className} block text-sm font-medium mb-2`}>
                Additional Gallery Images (Optional)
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
              <p className={`${libre.className} text-xs text-[#181818]/60 mt-1`}>
                Upload multiple images to showcase different angles and details
              </p>
              
              {imageFiles.length > 0 && (
                <div className="mt-4 space-y-3">
                  <p className={`${libre.className} text-sm font-medium`}>
                    Alt text for each image:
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
                PDF Template File (Optional)
              </label>
              <input
                type="file"
                accept=".pdf"
                onChange={(e) => setPdfFile(e.target.files?.[0] || null)}
                className={`${libre.className} w-full px-4 py-2 border border-[#DDD] rounded-md`}
              />
              {pdfFile && (
                <p className={`${libre.className} text-xs text-green-600 mt-1`}>
                  Selected: {pdfFile.name}
                </p>
              )}
              <p className={`${libre.className} text-xs text-[#181818]/60 mt-1`}>
                Upload the downloadable template (customers receive after purchase)
              </p>
            </div>
          </div>

          {/* Submit Buttons */}
          <div className="flex gap-3 pt-6 border-t">
            <button
              type="submit"
              disabled={uploading}
              className={`${libre.className} flex-1 bg-[#2F3A2E] text-white px-6 py-3 rounded-md hover:bg-[#3b4a3b] transition disabled:opacity-50 disabled:cursor-not-allowed font-medium`}
            >
              {uploading ? uploadProgress : "Create Product"}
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