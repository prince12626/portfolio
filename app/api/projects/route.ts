import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const filePath = path.join(process.cwd(), "data", "projects.json");

export async function GET() {
      try {
            const data = fs.readFileSync(filePath, "utf-8");
            return NextResponse.json(JSON.parse(data));
      } catch {
            return NextResponse.json([]);
      }
}

export async function POST(req: NextRequest) {
      const body = await req.json();

      fs.writeFileSync(filePath, JSON.stringify(body, null, 2));

      return NextResponse.json({ success: true });
}
