import { NextRequest, NextResponse } from "next/server";
import { extractText } from "unpdf";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get("file") as File | null;
    const jobDescription = (formData.get("jobDescription") as string) || "";

    if (!file) {
      return NextResponse.json({ error: "فایلی دریافت نشد" }, { status: 400 });
    }

    const arrayBuffer = await file.arrayBuffer();
    const buffer = new Uint8Array(arrayBuffer);

    let extractedText = "";

    try {
      const { text } = await extractText(buffer);
      extractedText = Array.isArray(text) ? text.join("\n") : text || "";
    } catch (pdfErr) {
      console.error("PDF Extraction error:", pdfErr);
    }

    // Clean up whitespace
    extractedText = extractedText.replace(/\s+/g, " ").trim();

    if (!extractedText || extractedText.length < 20) {
      return NextResponse.json(
        {
          error:
            "متنی در این فایل یافت نشد. اگر رزومه شما اسکن‌شده (عکس) است، لطفاً نسخه متنی آن را آپلود کنید.",
        },
        { status: 422 }
      );
    }

    return NextResponse.json({
      success: true,
      resumeText: extractedText,
      jobDescription: jobDescription.trim(),
    });
  } catch (error: any) {
    console.error("Global API Error:", error);
    return NextResponse.json(
      { error: "خطای سرور: " + (error.message || "Unknown error") },
      { status: 500 }
    );
  }
}