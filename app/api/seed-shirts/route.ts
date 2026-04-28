import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import Product from "@/models/Product";
import Category from "@/models/Category";

export async function GET() {
  try {
    await dbConnect();

    // Find or create category
    let category = await Category.findOne({ slug: "shirt" });
    if (!category) {
      category = await Category.create({
        name: "SHIRT",
        slug: "shirt",
        image: "/assets/images/catagory1.png",
      });
    }

    const dummyProducts = [
      {
        name: "Premium Oxford Formal Shirt - Sky Blue",
        slug: "premium-oxford-formal-sky",
        description: "Elegant formal shirt made from premium Oxford cotton. Perfect for office and special occasions.",
        price: 1250,
        compareAtPrice: 1550,
        category: category._id,
        images: ["https://images.unsplash.com/photo-1598033129183-c4f50c7176c8?q=80&w=800&auto=format&fit=crop"],
        sizes: ["M", "L", "XL", "XXL"],
        colors: ["Sky Blue"],
        stock: 45,
      },
      {
        name: "Casual Denim Shirt - Vintage Indigo",
        slug: "casual-denim-shirt-indigo",
        description: "Rugged yet comfortable denim shirt for a versatile casual look.",
        price: 1450,
        compareAtPrice: 1850,
        category: category._id,
        images: ["https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?q=80&w=800&auto=format&fit=crop"],
        sizes: ["S", "M", "L", "XL"],
        colors: ["Indigo"],
        stock: 30,
      },
      {
        name: "Linen Summer Shirt - Crisp White",
        slug: "linen-summer-shirt-white",
        description: "Breathable linen blend shirt, ideal for warm weather and beach outings.",
        price: 1350,
        compareAtPrice: 1650,
        category: category._id,
        images: ["https://images.unsplash.com/photo-1594932224828-b4b05a2308f5?q=80&w=800&auto=format&fit=crop"],
        sizes: ["M", "L", "XL"],
        colors: ["White"],
        stock: 25,
      },
      {
        name: "Checked Flannel Shirt - Red & Black",
        slug: "checked-flannel-shirt-red",
        description: "Soft flannel shirt with a classic check pattern for a cozy feel.",
        price: 1150,
        compareAtPrice: 1450,
        category: category._id,
        images: ["https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?q=80&w=800&auto=format&fit=crop"],
        sizes: ["S", "M", "L", "XL", "XXL"],
        colors: ["Red/Black"],
        stock: 55,
      }
    ];

    for (const prod of dummyProducts) {
      const existing = await Product.findOne({ slug: prod.slug });
      if (!existing) {
        await Product.create(prod);
      }
    }

    return NextResponse.json({ message: "Shirt products seeded successfully!" });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
