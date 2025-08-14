import { NextResponse } from "next/server";
import getContent from "../../../../servives/ai.service";

export async function POST(request) {
  try {
    const { code } = await request.json();
    
    if (!code || typeof code !== "string") {
      return NextResponse.json(
        { error: "Valid prompt is required", success: false },
        { status: 400 }
      );
    }
    
    const result = await getContent(code);
    
    return NextResponse.json({
      data: result,
      success: true
    },
{
    status:200
});
    
  } catch (error) {
    return NextResponse.json(
      { error: "Something went wrong", success: false },
      { status: 500 }
    );
  }
}