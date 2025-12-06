import { NextResponse } from "next/server"
import { db } from "@/lib/db"

// GET /api/proposals/all - Get all proposals
export async function GET() {
  // Enrich with vendor names
  const enrichedProposals = db.proposals.map((proposal) => {
    const vendor = db.vendors.find((v) => v.id === proposal.vendor_id)
    return {
      ...proposal,
      vendor_name: vendor?.name || proposal.vendor_name || "Unknown Vendor",
    }
  })

  return NextResponse.json(enrichedProposals)
}
