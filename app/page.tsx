"use client"

import useSWR, { mutate } from "swr"
import Link from "next/link"
import { Header } from "@/components/layout/header"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { FileText, Users, Inbox, TrendingUp, Trash2, Send } from "lucide-react"
import type { RFP, Vendor, EmailRaw, Proposal } from "@/lib/types"

const fetcher = async (url: string) => {
  const res = await fetch(url)
  if (!res.ok) {
    throw new Error("Failed to fetch data")
  }
  return res.json()
}

export default function DashboardPage() {
  const { data: rfps = [] } = useSWR<RFP[]>("/api/rfps", fetcher)
  const { data: vendors = [] } = useSWR<Vendor[]>("/api/vendors", fetcher)
  const { data: emails = [] } = useSWR<EmailRaw[]>("/api/email/list", fetcher)
  const { data: proposals = [] } = useSWR<Proposal[]>("/api/proposals/all", fetcher, { fallbackData: [] })

  const handleDeleteRFP = async (id: string) => {
    if (!confirm("Are you sure you want to delete this RFP?")) return

    try {
      await fetch(`/api/rfps/${id}`, { method: "DELETE" })
      mutate("/api/rfps")
    } catch (error) {
      console.error("Error deleting RFP:", error)
    }
  }

  const stats = [
    { name: "Total RFPs", value: rfps.length, icon: FileText, href: "/rfps/create", color: "text-blue-600" },
    { name: "Active Vendors", value: vendors.length, icon: Users, href: "/vendors", color: "text-emerald-600" },
    { name: "Proposals Received", value: proposals.length, icon: Inbox, href: "/inbox", color: "text-purple-600" },
    {
      name: "Ready to Compare",
      value: rfps.filter((r) => proposals.some((p) => p.rfp_id === r.id)).length,
      icon: TrendingUp,
      href: "/compare",
      color: "text-amber-600",
    },
  ]

  const statusColors: Record<string, string> = {
    draft: "bg-muted text-muted-foreground",
    sent: "bg-blue-100 text-blue-800",
    evaluating: "bg-amber-100 text-amber-800",
    awarded: "bg-emerald-100 text-emerald-800",
  }

  // Get proposal count for each RFP
  const getProposalCount = (rfpId: string) => proposals.filter((p) => p.rfp_id === rfpId).length

  return (
    <div className="min-h-screen bg-background">
      <Header title="Dashboard" description="Overview of your RFP management system" />

      <div className="p-6">
        {/* Stats Grid */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <Link key={stat.name} href={stat.href}>
              <Card className="transition-shadow hover:shadow-md">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium text-muted-foreground">{stat.name}</CardTitle>
                  <stat.icon className={`h-5 w-5 ${stat.color}`} />
                </CardHeader>
                <CardContent>
                  <div className="text-3xl font-bold">{stat.value}</div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        {/* Recent RFPs */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle>Recent RFPs</CardTitle>
            <CardDescription>Your latest procurement requests</CardDescription>
          </CardHeader>
          <CardContent>
            {rfps.length === 0 ? (
              <div className="py-8 text-center text-muted-foreground">
                <FileText className="mx-auto mb-2 h-12 w-12 opacity-50" />
                <p>No RFPs created yet</p>
                <Link href="/rfps/create" className="mt-2 inline-block text-sm text-primary hover:underline">
                  Create your first RFP
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {rfps.slice(0, 5).map((rfp) => {
                  const proposalCount = getProposalCount(rfp.id)
                  return (
                    <div key={rfp.id} className="flex items-center justify-between rounded-lg border p-4">
                      <div className="flex-1">
                        <h3 className="font-medium">{rfp.title}</h3>
                        <p className="text-sm text-muted-foreground">
                          {rfp.budget ? `${rfp.currency} ${rfp.budget.toLocaleString()}` : "No budget set"}
                          {rfp.delivery_timeline_days && ` • ${rfp.delivery_timeline_days} days`}
                          {proposalCount > 0 && ` • ${proposalCount} proposal${proposalCount > 1 ? "s" : ""}`}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge className={statusColors[rfp.status]}>{rfp.status}</Badge>
                        {rfp.status === "draft" && (
                          <Link href="/rfps/send">
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 text-muted-foreground hover:text-primary"
                            >
                              <Send className="h-4 w-4" />
                            </Button>
                          </Link>
                        )}
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8 text-muted-foreground hover:text-destructive"
                          onClick={(e) => {
                            e.preventDefault()
                            handleDeleteRFP(rfp.id)
                          }}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          <Link href="/rfps/create">
            <Card className="cursor-pointer transition-shadow hover:shadow-md">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <FileText className="h-5 w-5 text-blue-600" />
                  Create RFP
                </CardTitle>
                <CardDescription>Describe your procurement needs in natural language</CardDescription>
              </CardHeader>
            </Card>
          </Link>

          <Link href="/vendors">
            <Card className="cursor-pointer transition-shadow hover:shadow-md">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Users className="h-5 w-5 text-emerald-600" />
                  Manage Vendors
                </CardTitle>
                <CardDescription>Add, edit, or remove vendors from your database</CardDescription>
              </CardHeader>
            </Card>
          </Link>

          <Link href="/compare">
            <Card className="cursor-pointer transition-shadow hover:shadow-md">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <TrendingUp className="h-5 w-5 text-amber-600" />
                  Compare Proposals
                </CardTitle>
                <CardDescription>Use AI to analyze and recommend the best vendor</CardDescription>
              </CardHeader>
            </Card>
          </Link>
        </div>

        {/* Workflow Guide */}
        <Card className="mt-6">
          <CardHeader>
            <CardTitle>How It Works</CardTitle>
            <CardDescription>Follow these steps to manage your RFP workflow</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-5">
              <div className="text-center">
                <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 text-blue-600 font-semibold">
                  1
                </div>
                <p className="text-sm font-medium">Create RFP</p>
                <p className="text-xs text-muted-foreground">Describe needs in natural language</p>
              </div>
              <div className="text-center">
                <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 font-semibold">
                  2
                </div>
                <p className="text-sm font-medium">Add Vendors</p>
                <p className="text-xs text-muted-foreground">Build your vendor database</p>
              </div>
              <div className="text-center">
                <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-purple-100 text-purple-600 font-semibold">
                  3
                </div>
                <p className="text-sm font-medium">Send RFP</p>
                <p className="text-xs text-muted-foreground">Distribute to selected vendors</p>
              </div>
              <div className="text-center">
                <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-orange-100 text-orange-600 font-semibold">
                  4
                </div>
                <p className="text-sm font-medium">Receive Responses</p>
                <p className="text-xs text-muted-foreground">AI parses vendor proposals</p>
              </div>
              <div className="text-center">
                <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-full bg-amber-100 text-amber-600 font-semibold">
                  5
                </div>
                <p className="text-sm font-medium">Compare & Decide</p>
                <p className="text-xs text-muted-foreground">AI recommends best vendor</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
