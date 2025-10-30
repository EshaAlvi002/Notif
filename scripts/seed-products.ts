require("dotenv").config({ path: ".env.local" });
const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY; // Get from Supabase Settings > API

const supabase = createClient(supabaseUrl, supabaseServiceKey);

const PRODUCTS = [
  {
    slug: "classic-invitation",
    title: "Classic Invitation",
    price: 55,
    category: "invitations",
    thumb: "/Listing 1/1.png",
    images: ["/Listing 1/1.png",
             "/Listing 1/2.png",
             "/Listing 1/3.png",
             "/Listing 1/4.png",
             "/Listing 1/5.png",
             "/Listing 1/6.png",
             "/Listing 1/7.png",
             "/Listing 1/8.png",],
    description:
      "A refined, editorial invitation with balanced type hierarchy and generous white space. Fully editable names, dates, and venue details.",
  },
  {
    slug: "classic-invitation-2",
    title: "Classic Invitation 2",
    price: 55,
    category: "invitations",
    thumb: "/Listing 2/1.png",
    images: ["/Listing 2/1.png",
             "/Listing 2/2.png",
             "/Listing 2/3.png",
             "/Listing 2/4.png",
             "/Listing 2/5.png",
             "/Listing 2/6.png",
             "/Listing 2/7.png",
             "/Listing 2/8.png",],
    description:
      "A refined, editorial invitation with balanced type hierarchy and generous white space. Fully editable names, dates, and venue details.",
  },
  {
    slug: "classic-invitation-3",
    title: "Classic Invitation 3",
    price: 55,
    category: "invitations",
    thumb: "/Listing 3/1.jpg",
    images: ["/Listing 3/1.jpg",
             "/Listing 3/2.jpg",
             "/Listing 3/3.jpg",
             "/Listing 3/4.jpg",
             "/Listing 3/5.jpg",
             "/Listing 3/6.jpg",
             "/Listing 3/7.jpg",
             "/Listing 3/8.jpg",],
    description:
      "A refined, editorial invitation with balanced type hierarchy and generous white space. Fully editable names, dates, and venue details.",
  },
  {
    slug: "classic-invitation-4",
    title: "Classic Invitation 4",
    price: 55,
    category: "invitations",
    thumb: "/Listing 4/1.png",
    images: ["/Listing 4/1.png",
             "/Listing 4/2.png",
             "/Listing 4/3.png",
             "/Listing 4/4.png",
             "/Listing 4/5.png",
             "/Listing 4/6.png",
             "/Listing 4/7.png",
             "/Listing 4/8.png",],
    description:
      "A refined, editorial invitation with balanced type hierarchy and generous white space. Fully editable names, dates, and venue details.",
  },
  {
    slug: "classic-invitation-5",
    title: "Classic Invitation 5",
    price: 55,
    category: "invitations",
    thumb: "/Listing 5/1.png",
    images: ["/Listing 5/1.png",
             "/Listing 5/2.png",
             "/Listing 5/3.png",
             "/Listing 5/4.png",
             "/Listing 5/5.png",
             "/Listing 5/6.png",
             "/Listing 5/7.png",
             "/Listing 5/8.png",],
    description:
      "A refined, editorial invitation with balanced type hierarchy and generous white space. Fully editable names, dates, and venue details.",
  },
  {
    slug: "classic-invitation-6",
    title: "Classic Invitation 6",
    price: 55,
    category: "invitations",
    thumb: "/Listing 7/1.png",
    images: ["/Listing 7/1.png",
             "/Listing 7/2.png",
             "/Listing 7/3.png",
             "/Listing 7/4.png",
             "/Listing 7/5.png",
             "/Listing 7/6.png",
             "/Listing 7/7.png",
             "/Listing 7/8.png",],
    description:
      "A refined, editorial invitation with balanced type hierarchy and generous white space. Fully editable names, dates, and venue details.",
  },
  {
    slug: "minimal-save-the-date-1",
    title: "Minimal Save The Date 1",
    price: 35,
    category: "save-the-dates",
    thumb: "/Listing 6/1.png",
    images: ["/Listing 6/1.png",
             "/Listing 6/2.png",
             "/Listing 6/3.png",
             "/Listing 6/4.png",
             "/Listing 6/5.png",
             "/Listing 6/6.png",
             "/Listing 6/7.png",
             "/Listing 6/8.png",],
    description:
      "Clean lines and modern balance—announce your day with quiet confidence. Optimized for print and digital sharing.",
  },
  {
    slug: "minimal-save-the-date-2",
    title: "Minimal Save The Date 2",
    price: 35,
    category: "save-the-dates",
    thumb: "/Listing 8/1.png",
    images: ["/Listing 8/1.png",
             "/Listing 8/2.png",
             "/Listing 8/3.png",
             "/Listing 8/4.png",
             "/Listing 8/5.png",
             "/Listing 8/6.png",
             "/Listing 8/7.png",
             "/Listing 8/8.png",],
    description:
      "Clean lines and modern balance—announce your day with quiet confidence. Optimized for print and digital sharing.",
  },
  {
    slug: "harmonized-bundle-1",
    title: "Harmonized Wedding Bundle 1",
    price: 120,
    category: "bundles",
    thumb: "/Listing 9/1.png",
    images: ["/Listing 9/1.png",
             "/Listing 9/2.png",
             "/Listing 9/3.png",
             "/Listing 9/4.png",
             "/Listing 9/5.png",
             "/Listing 9/6.png",
             "/Listing 9/7.png",
             "/Listing 9/8.png",
             "/Listing 9/9.png",
             "/Listing 9/10.png",],
    description:
      "A cohesive suite including Invitation, Save The Date, RSVP, and Menu—everything styled to match effortlessly.",
  },
  {
    slug: "harmonized-bundle-2",
    title: "Harmonized Wedding Bundle 2",
    price: 120,
    category: "bundles",
    thumb: "/Listing 10/1.png",
    images: ["/Listing 10/1.png",
             "/Listing 10/2.png",
             "/Listing 10/3.png",
             "/Listing 10/4.png",
             "/Listing 10/5.png",
             "/Listing 10/6.png",
             "/Listing 10/7.png",
             "/Listing 10/8.png",          
             "/Listing 10/9.png",
             "/Listing 10/10.png",],
    description:
      "A cohesive suite including Invitation, Save The Date, RSVP, and Menu—everything styled to match effortlessly.",
  },
  {
    slug: "harmonized-bundle-3",
    title: "Harmonized Wedding Bundle 3",
    price: 120,
    category: "bundles",
    thumb: "/Listing 11/1.png",
    images: ["/Listing 11/1.png",
             "/Listing 11/2.png",
             "/Listing 11/3.png",
             "/Listing 11/4.png",
             "/Listing 11/5.png",
             "/Listing 11/6.png",
             "/Listing 11/7.png",
             "/Listing 11/8.png",          
             "/Listing 11/9.png",
             "/Listing 11/10.png",],
    description:
      "A cohesive suite including Invitation, Save The Date, RSVP, and Menu—everything styled to match effortlessly.",
  },
];

async function seedProducts() {
  console.log('Starting to seed products...');

  for (const product of PRODUCTS) {
    // Construct PDF URL - this assumes your PDFs are named like: classic-invitation.pdf
    const pdfUrl = `${supabaseUrl}/storage/v1/object/public/product-pdfs/${product.slug}.pdf`;

    const { data, error } = await supabase
      .from('products')
      .upsert({
        slug: product.slug,
        title: product.title,
        price: product.price,
        category: product.category,
        thumb: product.thumb,
        images: product.images,
        description: product.description,
        pdf_url: pdfUrl,
      }, { onConflict: 'slug' });

    if (error) {
      console.error(`❌ Error seeding ${product.slug}:`, error);
    } else {
      console.log(`✓ Seeded ${product.slug}`);
    }
  }

  console.log('✅ Done seeding products!');
  process.exit(0);
}

seedProducts();