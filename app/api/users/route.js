import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { z } from "zod";

export const runtime = "nodejs";

// Schema validasi
const userSchema = z.object({
  name: z.string().min(1, "Nama wajib diisi"),
  email: z.string().email("Email tidak valid"),
  password: z.string().min(6, "Password minimal 6 karakter"),
});

// GET : ambil semua user
export async function GET() {
  const users = await prisma.user.findMany();
  return NextResponse.json(users);
}

// POST : buat user baru
export async function POST(request) {
  try {
    const body = await request.json();

    const validation = userSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        {
          message: "Input tidak valid",
          error: validation.error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }

    const newUser = await prisma.user.create({
      data: validation.data, // gunakan data yang sudah tervalidasi
    });

    return NextResponse.json(newUser, { status: 200 });
  } catch (error) {
    console.error("Error POST User:", error);
    return NextResponse.json({ message: "Server error" }, { status: 500 });
  }
}
