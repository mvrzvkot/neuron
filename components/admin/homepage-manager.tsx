"use client"

import { useEffect, useState } from "react"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { Save, Loader2 } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

interface HomepageSection {
  id: string
  section_key: string
  title: string
  subtitle: string
  content: string
  image_url?: string
  cta_text?: string
  cta_link?: string
  is_visible: boolean
}

export function HomepageManager() {
  const [sections, setSections] = useState<HomepageSection[]>([])
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)
  const supabase = createClient()

  const fetchSections = async () => {
    setLoading(true)
    const { data, error } = await supabase.from("homepage_content").select("*").order("order_index")

    if (!error && data) {
      setSections(data)
    }
    setLoading(false)
  }

  useEffect(() => {
    fetchSections()
  }, [])

  const handleSave = async (section: HomepageSection) => {
    setError(null)
    setSuccess(null)
    setSaving(section.id)

    const { error } = await supabase
      .from("homepage_content")
      .update({
        title: section.title,
        subtitle: section.subtitle,
        content: section.content,
        image_url: section.image_url,
        cta_text: section.cta_text,
        cta_link: section.cta_link,
        is_visible: section.is_visible,
        updated_at: new Date().toISOString(),
      })
      .eq("id", section.id)

    if (error) {
      setError("Błąd podczas zapisywania")
    } else {
      setSuccess("Zapisano pomyślnie")
      setTimeout(() => setSuccess(null), 3000)
    }

    setSaving(null)
  }

  const updateSection = (id: string, field: string, value: any) => {
    setSections((prev) => prev.map((s) => (s.id === id ? { ...s, [field]: value } : s)))
  }

  if (loading) {
    return <p className="text-center text-muted-foreground">Ładowanie...</p>
  }

  const sectionLabels: Record<string, string> = {
    hero: "Hero (Sekcja główna)",
    about: "O nas",
    project_dwi: "Projekt DWI MRI",
    project_vep: "Projekt VEP + MRI",
    join: "Dołącz do nas",
    contact: "Kontakt",
  }

  return (
    <div className="space-y-4">
      {error && (
        <Alert variant="destructive">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}
      {success && (
        <Alert>
          <AlertDescription>{success}</AlertDescription>
        </Alert>
      )}

      <Tabs defaultValue={sections[0]?.section_key}>
        <TabsList className="grid w-full grid-cols-6">
          {sections.map((section) => (
            <TabsTrigger key={section.section_key} value={section.section_key}>
              {sectionLabels[section.section_key] || section.section_key}
            </TabsTrigger>
          ))}
        </TabsList>

        {sections.map((section) => (
          <TabsContent key={section.section_key} value={section.section_key}>
            <Card>
              <CardHeader>
                <CardTitle>{sectionLabels[section.section_key] || section.section_key}</CardTitle>
                <CardDescription>Edytuj treść sekcji {section.section_key}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label htmlFor={`visible-${section.id}`}>Widoczna na stronie</Label>
                  <Switch
                    id={`visible-${section.id}`}
                    checked={section.is_visible}
                    onCheckedChange={(checked) => updateSection(section.id, "is_visible", checked)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor={`title-${section.id}`}>Tytuł</Label>
                  <Input
                    id={`title-${section.id}`}
                    value={section.title || ""}
                    onChange={(e) => updateSection(section.id, "title", e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor={`subtitle-${section.id}`}>Podtytuł</Label>
                  <Input
                    id={`subtitle-${section.id}`}
                    value={section.subtitle || ""}
                    onChange={(e) => updateSection(section.id, "subtitle", e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor={`content-${section.id}`}>Treść</Label>
                  <Textarea
                    id={`content-${section.id}`}
                    value={section.content || ""}
                    onChange={(e) => updateSection(section.id, "content", e.target.value)}
                    rows={6}
                  />
                </div>

                <Button onClick={() => handleSave(section)} disabled={saving === section.id} className="w-full">
                  {saving === section.id ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Zapisywanie...
                    </>
                  ) : (
                    <>
                      <Save className="mr-2 h-4 w-4" />
                      Zapisz zmiany
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  )
}
