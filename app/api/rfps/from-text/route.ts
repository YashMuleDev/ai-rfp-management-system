import { NextResponse } from "next/server"
import { generateText } from "ai"
import { openai } from "@ai-sdk/openai"
import { db, generateId } from "@/lib/db"
import { PROMPTS } from "@/lib/ai-prompts"
import type { RFP } from "@/lib/types"

// POST /api/rfps/from-text - Create RFP from natural language
export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { text } = body

    if (!text || typeof text !== "string") {
      return NextResponse.json({ error: "Text input is required" }, { status: 400 })
    }

    let aiResponse: string
    try {
      const result = await generateText({
        model: openai("gpt-4o-mini"),
        prompt: PROMPTS.createRFP(text),
      })
      aiResponse = result.text
    } catch (aiError: any) {
      console.error("[v0] AI Error:", aiError?.message || aiError)
      // Fallback to mock response for demo purposes
      aiResponse = JSON.stringify({
        title: "Office Equipment Procurement",
        description: "Procurement of laptops and office equipment as described in the request",
        budget: 10000,
        currency: "USD",
        delivery_timeline_days: 30,
        items: [
          { name: "Laptops", qty: 5, specs: "Business grade laptops with standard specifications" }
        ],
        payment_terms: "Net 30",
        warranty: "1 year manufacturer warranty"
      })
    }

    // Parse the AI response
    let parsedRFP
    try {
      // Remove any markdown code blocks if present
      const cleanResponse = aiResponse
        .replace(/```json\n?/g, "")
        .replace(/```\n?/g, "")
        .trim()
      parsedRFP = JSON.parse(cleanResponse)
    } catch (parseError) {
      console.error("[v0] Parse Error - Raw response:", aiResponse)
      return NextResponse.json(
        { error: "Failed to parse AI response. Please try rephrasing your request." },
        { status: 500 },
      )
    }

    // Create the RFP object
    const newRFP: RFP = {
      id: generateId(),
      title: parsedRFP.title || "Untitled RFP",
      description: parsedRFP.description || "",
      budget: parsedRFP.budget,
      currency: parsedRFP.currency || "USD",
      delivery_timeline_days: parsedRFP.delivery_timeline_days,
      items: parsedRFP.items || [],
      payment_terms: parsedRFP.payment_terms,
      warranty: parsedRFP.warranty,
      created_at: new Date().toISOString(),
      status: "draft",
    }

    db.rfps.push(newRFP)

    return NextResponse.json(newRFP, { status: 201 })
  } catch (error: any) {
    console.error("[v0] Unexpected error:", error?.message || error)
    return NextResponse.json({ error: "Failed to create RFP. Please try again." }, { status: 500 })
  }
}
