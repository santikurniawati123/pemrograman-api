import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// ================= GET =================
export async function GET(request, { params }) {
  try {
    // ✅ WAJIB await params (Next.js terbaru)
    const { id } = await params;
    const idProduct = Number(id);

    if (isNaN(idProduct)) {
      return NextResponse.json(
        { message: "Invalid product ID" },
        { status: 400 }
      );
    }

    const product = await prisma.product.findUnique({
      where: { id: idProduct },
      include: { category: true },
    });

    if (!product) {
      return NextResponse.json(
        { message: "Product not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(product, { status: 200 });
  } catch (error) {
    console.error("Server error", error);
    return NextResponse.json(
      { error: "Internal Server error" },
      { status: 500 }
    );
  }
}

// ================= PUT =================
export async function PUT(request, { params }) {
  try {
    const { id } = await params;
    const idProduct = Number(id);
    const data = await request.json();

    let updateData = {
      name: data.name,
      price: data.price,
      stock: data.stock,
    };

    if (data.hapusKategori) {
      updateData.category = { disconnect: true };
    } else if (data.categoryId) {
      updateData.category = {
        connect: { id: data.categoryId },
      };
    }

    const updatedProduct = await prisma.product.update({
      where: { id: idProduct },
      data: updateData,
      include: { category: true },
    });

    return NextResponse.json(
      { message: "Produk berhasil diupdate", data: updatedProduct },
      { status: 200 }
    );
  } catch (error) {
    console.error("Server error", error);
    return NextResponse.json(
      { error: "Internal Server error" },
      { status: 500 }
    );
  }
}

// ================= DELETE =================
export async function DELETE(request, { params }) {
  try {
    const { id } = await params;
    const idProduct = Number(id);

    const deletedProduct = await prisma.product.delete({
      where: { id: idProduct },
    });

    return NextResponse.json(
      {
        message: "Product deleted successfully",
        data: deletedProduct,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Delete error", error);
    return NextResponse.json(
      { message: "Error deleting product. ID not found." },
      { status: 404 }
    );
  }
}
