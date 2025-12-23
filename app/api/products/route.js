import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { id } from "zod/locales";

export const runtime = "nodejs";

// GET => ambil semua produk
export async function GET() {
  try {
    const products = await prisma.product.findMany({
      select: {
        id: true,
        name: true,
        price: true,
        stock: true,
        category: {
          select: {
            name: true,
          },
        },
      },
    });

    return NextResponse.json(products);
  } catch (error) {
    console.error("Server error", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}

// POST => tambah produk baru
export async function POST(request) {
  try {
    const data = await request.json();

    const newProduct = await prisma.product.create({
      data: {
        name: data.name,
        price: data.price,
        stock: data.stock,
        category: {
          connect: { id: data.categoryId },
        },
      },
    });

    return NextResponse.json(newProduct, { status: 201 });
  } catch (error) {
    console.error("Server error", error);
    return NextResponse.json(
      { error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
