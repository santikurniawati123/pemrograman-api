import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

//GET
export async function GET() {
  try {
    const products = await prisma.product.findMany();
    return NextResponse.json(products, { status: 201 });
  } catch (error) {
    console.error("Server error", error);
    return NextResponse.json(
      { message: "Internal Server error" },
      { status: 500 }
    );
  }
}

//POST
export async function POST(request) {
  try {
    const data = await request.json();
    const newCategory = await prisma.category.create({
      data: {
        name: data.categoryName,
        product: {
          create: [
            {
              name: data.name,
              price: data.price,
              stock: data.stock,
            },
          ],
        },
      },
      include: { product: true }, //melihat hasil product yang dibuat
    });
    return NextResponse.json(newProduct, { status: 201 });
  } catch (error) {
    console.error("Server error", error);
    return NextResponse.json(
      { message: "Internal Server error" },
      { status: 500 }
    );
  }
}
