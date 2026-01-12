import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Calendar, ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { createClient } from "@/lib/supabase/server"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Aktualności - KNFM neuron",
  description: "Najnowsze informacje o działalności Koła Naukowego Fizyki Medycznej neuron",
}

export default async function NewsPage() {
  const supabase = await createClient()

  const { data: news, error } = await supabase.from("news").select("*").order("published_at", { ascending: false })

  if (error) {
    console.error("[v0] Error fetching news:", error)
  }

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        <div className="mb-8">
          <Button asChild variant="ghost" className="gap-2 mb-4">
            <Link href="/">
              <ArrowLeft className="h-4 w-4" />
              Powrót do strony głównej
            </Link>
          </Button>
          <h1 className="text-4xl font-bold tracking-tight md:text-5xl mb-4">Aktualności</h1>
          <p className="text-lg text-muted-foreground">
            Najnowsze informacje o działalności koła, projektach badawczych i wydarzeniach
          </p>
        </div>

        {!news || news.length === 0 ? (
          <Card>
            <CardContent className="p-12 text-center">
              <p className="text-muted-foreground">Brak aktualności do wyświetlenia.</p>
            </CardContent>
          </Card>
        ) : (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {news.map((post) => (
              <Card key={post.id} className="flex flex-col border-border/50 hover:border-primary/50 transition-colors">
                {post.featured_image && (
                  <div className="aspect-video overflow-hidden rounded-t-lg">
                    <img
                      src={post.featured_image || "/placeholder.svg"}
                      alt={post.title}
                      className="h-full w-full object-cover transition-transform hover:scale-105"
                    />
                  </div>
                )}
                <CardHeader>
                  <div className="mb-2 flex items-center gap-2 text-xs text-muted-foreground">
                    <Calendar className="h-3 w-3" />
                    <time dateTime={post.published_at}>
                      {new Date(post.published_at).toLocaleDateString("pl-PL", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </time>
                  </div>
                  <CardTitle className="line-clamp-2">
                    <Link href={`/aktualnosci/${post.slug}`} className="hover:text-primary transition-colors">
                      {post.title}
                    </Link>
                  </CardTitle>
                  <CardDescription className="line-clamp-3">{post.excerpt}</CardDescription>
                </CardHeader>
                <CardContent className="mt-auto">
                  <Button asChild variant="outline" className="w-full bg-transparent">
                    <Link href={`/aktualnosci/${post.slug}`}>Czytaj więcej</Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
