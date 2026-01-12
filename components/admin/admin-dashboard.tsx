"use client"

import { useState } from "react"
import type { User } from "@supabase/supabase-js"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { LogOut, Newspaper, Home, Users } from "lucide-react"
import { createClient } from "@/lib/supabase/client"
import { useRouter } from "next/navigation"
import { NewsManager } from "./news-manager"
import { HomepageManager } from "./homepage-manager"
import { TeamManager } from "./team-manager"

interface AdminDashboardProps {
  user: User
}

export function AdminDashboard({ user }: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState("news")
  const router = useRouter()
  const supabase = createClient()

  const handleLogout = async () => {
    await supabase.auth.signOut()
    router.push("/")
    router.refresh()
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-primary/5">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Panel administracyjny</h1>
            <p className="text-muted-foreground">Zarządzanie treścią strony KNFM neuron</p>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground">{user.email}</span>
            <Button variant="outline" onClick={handleLogout}>
              <LogOut className="mr-2 h-4 w-4" />
              Wyloguj
            </Button>
          </div>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="news" className="gap-2">
              <Newspaper className="h-4 w-4" />
              Aktualności
            </TabsTrigger>
            <TabsTrigger value="homepage" className="gap-2">
              <Home className="h-4 w-4" />
              Strona główna
            </TabsTrigger>
            <TabsTrigger value="team" className="gap-2">
              <Users className="h-4 w-4" />
              Zespół
            </TabsTrigger>
          </TabsList>

          <TabsContent value="news" className="mt-6">
            <NewsManager />
          </TabsContent>

          <TabsContent value="homepage" className="mt-6">
            <HomepageManager />
          </TabsContent>

          <TabsContent value="team" className="mt-6">
            <TeamManager />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
