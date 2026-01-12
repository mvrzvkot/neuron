"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { createClient } from "@/lib/supabase/client"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowLeft, Save, Loader2, X } from "lucide-react"
import { Alert, AlertDescription } from "@/components/ui/alert"
import Image from "next/image"

interface NewsPost {
  id: string
  title: string
  slug: string
  excerpt: string
  content: string
  featured_image?: string
  published_at: string
}

interface NewsEditorProps {
  post: NewsPost | null
  onClose: () => void
  onSave: () => void
}

export function NewsEditor({ post, onClose, onSave }: NewsEditorProps) {
  const [title, setTitle] = useState(post?.title || "")
  const [slug, setSlug] = useState(post?.slug || "")
  const [excerpt, setExcerpt] = useState(post?.excerpt || "")
  const [content, setContent] = useState(post?.content || "")
  const [featuredImage, setFeaturedImage] = useState(post?.featured_image || "")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [uploading, setUploading] = useState(false)
  const [imageFile, setImageFile] = useState<File | null>(null)
  const supabase = createClient()

  useEffect(() => {
    if (title && !post) {
      const generatedSlug = title
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "")
      setSlug(generatedSlug)
    }
  }, [title, post])

  const handleSave = async () => {
    setError(null)
    setLoading(true)

    try {
      const postData = {
        title,
        slug,
        excerpt,
        content,
        featured_image: featuredImage || null,
      }

      if (post) {
        const { error } = await supabase.from("news").update(postData).eq("id", post.id)
        if (error) throw error
      } else {
        const { error } = await supabase.from("news").insert([postData])
        if (error) throw error
      }

      onSave()
    } catch (err: any) {
      setError(err.message || "Wystąpił błąd podczas zapisywania")
    } finally {
      setLoading(false)
    }
  }

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    setImageFile(file)
    setUploading(true)
    setError(null)

    try {
      const formData = new FormData()
      formData.append("file", file)

      const response = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      })

      if (!response.ok) throw new Error("Upload failed")

      const data = await response.json()
      setFeaturedImage(data.url)
    } catch (err: any) {
      setError(err.message || "Nie udało się przesłać obrazka")
    } finally {
      setUploading(false)
    }
  }

  const handleRemoveImage = () => {
    setFeaturedImage("")
    setImageFile(null)
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>{post ? "Edytuj wpis" : "Nowy wpis"}</CardTitle>
          <Button variant="outline" onClick={onClose}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Wróć
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        {error && (
          <Alert variant="destructive">
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        )}

        <div className="space-y-2">
          <Label htmlFor="title">Tytuł</Label>
          <Input id="title" value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Tytuł wpisu" />
        </div>

        <div className="space-y-2">
          <Label htmlFor="slug">Slug URL</Label>
          <Input id="slug" value={slug} onChange={(e) => setSlug(e.target.value)} placeholder="slug-wpisu" />
          <p className="text-xs text-muted-foreground">URL: /aktualnosci/{slug || "slug-wpisu"}</p>
        </div>

        <div className="space-y-2">
          <Label htmlFor="excerpt">Krótki opis</Label>
          <Textarea
            id="excerpt"
            value={excerpt}
            onChange={(e) => setExcerpt(e.target.value)}
            placeholder="Krótki opis wpisu..."
            rows={3}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="content">Treść</Label>
          <Textarea
            id="content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Pełna treść wpisu..."
            rows={15}
            className="font-mono text-sm"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="image">Obrazek wyróżniający</Label>
          {featuredImage ? (
            <div className="space-y-2">
              <div className="relative aspect-video w-full overflow-hidden rounded-lg border">
                <Image src={featuredImage || "/placeholder.svg"} alt="Preview" fill className="object-cover" />
              </div>
              <Button variant="outline" size="sm" onClick={handleRemoveImage} className="w-full bg-transparent">
                <X className="mr-2 h-4 w-4" />
                Usuń obrazek
              </Button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Input
                id="image"
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                disabled={uploading}
                className="cursor-pointer"
              />
              {uploading && <Loader2 className="h-4 w-4 animate-spin" />}
            </div>
          )}
        </div>

        <Button onClick={handleSave} disabled={loading || !title || !slug || !content} className="w-full">
          {loading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Zapisywanie...
            </>
          ) : (
            <>
              <Save className="mr-2 h-4 w-4" />
              Zapisz
            </>
          )}
        </Button>
      </CardContent>
    </Card>
  )
}
