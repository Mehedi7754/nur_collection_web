import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import Product from "@/models/Product";
import Category from "@/models/Category";

export async function GET() {
  try {
    await dbConnect();

    // Find or create category
    let category = await Category.findOne({ slug: "polo" });
    if (!category) {
      category = await Category.create({
        name: "POLO SHIRT",
        slug: "polo",
        image: "/assets/images/catagory4.png",
      });
    }

    // Dummy Polo Products matching the image reference
    const dummyProducts = [
      {
        name: "Men's T-shirt - Islam The Solution polo",
        slug: "mens-polo-islam-solution",
        description: "Premium cotton polo shirt with unique design.",
        price: 316,
        compareAtPrice: 395,
        category: category._id,
        images: ["https://images.unsplash.com/photo-1581655353564-df123a1eb820?q=80&w=600&auto=format&fit=crop"],
        sizes: ["M", "L", "XL"],
        colors: ["Navy Blue"],
        stock: 50,
      },
      {
        name: "Premium Cotton Polo - Insafer Bangladesh",
        slug: "premium-cotton-polo-insaf",
        description: "Comfortable daily wear polo shirt.",
        price: 440,
        compareAtPrice: 550,
        category: category._id,
        images: ["https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=600&auto=format&fit=crop"],
        sizes: ["S", "M", "L", "XL"],
        colors: ["Black"],
        stock: 100,
      },
      {
        name: "Premium Cotton Polo - 1000",
        slug: "premium-cotton-polo-1000",
        description: "High quality solid color polo.",
        price: 440,
        compareAtPrice: 550,
        category: category._id,
        images: ["https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=600&auto=format&fit=crop"],
        sizes: ["M", "L", "XL", "XXL"],
        colors: ["Light Coffee"],
        stock: 20,
      },
      {
        name: "Premium Cotton Polo - Khilafah & Shariah",
        slug: "premium-cotton-polo-khilafah",
        description: "White breathable polo shirt for summer.",
        price: 440,
        compareAtPrice: 550,
        category: category._id,
        images: ["https://images.unsplash.com/photo-1576566588028-4147f3842f27?q=80&w=600&auto=format&fit=crop"],
        sizes: ["M", "L", "XL"],
        colors: ["White"],
        stock: 35,
      }
    ];

    // Check if products exist to avoid duplication
    for (const prod of dummyProducts) {
      const existing = await Product.findOne({ slug: prod.slug });
      if (!existing) {
        await Product.create(prod);
      }
    }

    return NextResponse.json({ message: "Polo products seeded successfully!" });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
