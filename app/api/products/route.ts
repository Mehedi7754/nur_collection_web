import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import Product from "@/models/Product";
import Category from "@/models/Category";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const category = searchParams.get("category");
    const sort = searchParams.get("sort") || "newest";
    const featured = searchParams.get("featured");
    const query = searchParams.get("q");

    await dbConnect();

    let filter: any = {};

    if (category) {
      const categoryDoc = await Category.findOne({ slug: category });
      if (categoryDoc) {
        filter.category = categoryDoc._id;
      }
    }

    if (featured === "true") {
      filter.featured = true;
    }

    if (query) {
      filter.$or = [
        { name: { $regex: query, $options: "i" } },
        { description: { $regex: query, $options: "i" } },
        { tags: { $regex: query, $options: "i" } },
      ];
    }

    let sortOptions: any = {};
    if (sort === "newest") {
      sortOptions = { createdAt: -1 };
    } else if (sort === "price-low") {
      sortOptions = { price: 1 };
    } else if (sort === "price-high") {
      sortOptions = { price: -1 };
    }

    const products = await Product.find(filter)
      .populate("category")
      .sort(sortOptions)
      .limit(20);

    return NextResponse.json(products);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
