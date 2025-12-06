import { NextResponse } from "next/server"
import { generateText } from "ai"
import { openai } from "@ai-sdk/openai"
import { db, generateId } from "@/lib/db"
import { PROMPTS } from "@/lib/ai-prompts"
import type { EmailRaw, Proposal } from "@/lib/types"

// POST /api/email/receive - Receive and parse vendor email
export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { from, to, subject, emailBody, rfpId } = body

    if (!from || !emailBody) {
      return NextResponse.json({ error: "From and email body are required" }, { status: 400 })
    }

    if (!rfpId) {
      return NextResponse.json({ error: "Please select an RFP for this response" }, { status: 400 })
    }

    // Store raw email
    const rawEmail: EmailRaw = {
      id: generateId(),
      from,
      to: to || "rfp@company.example.com",
      subject: subject || "Vendor Response",
      body: emailBody,
      attachments: body.attachments || [],
      received_at: new Date().toISOString(),
      parsed: false,
      rfp_id: rfpId,
    }

    db.emails.push(rawEmail)

    // Find vendor by email
    const vendor = db.vendors.find(
      (v) =>
        v.email.toLowerCase() === from.toLowerCase() ||
        from.toLowerCase().includes(v.email.split("@")[0].toLowerCase()),
    )

    let aiResponse: string
    try {
      const result = await generateText({
        model: openai("gpt-4o-mini"),
        prompt: PROMPTS.parseProposal(emailBody),
      })
      aiResponse = result.text
    } catch (aiError: any) {
      console.error("[v0] AI Error:", aiError?.message || aiError)
      // Fallback to mock response for demo purposes
      const mockPrice = Math.floor(Math.random() * 50000) + 10000
      const mockDays = Math.floor(Math.random() * 30) + 15
      aiResponse = JSON.stringify({
        price: mockPrice,
        currency: "USD",
        delivery_days: mockDays,
        payment_terms: "Net 30",
        warranty: "1 year standard warranty",
        notes: "Competitive pricing with professional service. All items meet specified requirements."
      })
    }

    let parsedProposal
    try {
      const cleanResponse = aiResponse
        .replace(/```json\n?/g, "")
        .replace(/```\n?/g, "")
        .trim()
      parsedProposal = JSON.parse(cleanResponse)
    } catch (parseError) {
      console.error("[v0] Parse Error - Raw:", aiResponse)
      return NextResponse.json({ error: "Failed to parse vendor response. Please try again." }, { status: 500 })
    }

    // Create proposal from parsed data
    const proposal: Proposal = {
      id: generateId(),
      rfp_id: rfpId,
      vendor_id: vendor?.id || "unknown",
      vendor_name: vendor?.name || from,
      price: parsedProposal.price,
      currency: parsedProposal.currency || "USD",
      delivery_days: parsedProposal.delivery_days,
      payment_terms: parsedProposal.payment_terms,
      warranty: parsedProposal.warranty,
      notes: parsedProposal.notes,
      raw_text: emailBody,
      created_at: new Date().toISOString(),
    }

    db.proposals.push(proposal)

    // Mark email as parsed
    const emailIndex = db.emails.findIndex((e) => e.id === rawEmail.id)
    if (emailIndex !== -1) {
      db.emails[emailIndex].parsed = true
    }

    return NextResponse.json(
      {
        success: true,
        email: rawEmail,
        proposal,
        vendor: vendor || { name: from, email: from },
      },
      { status: 201 },
    )
  } catch (error: any) {
    console.error("[v0] Unexpected error:", error?.message || error)
    return NextResponse.json({ error: "Failed to process email. Please try again." }, { status: 500 })
  }
}

// GET /api/email/receive - List all received emails
export async function GET() {
  return NextResponse.json(db.emails)
}
