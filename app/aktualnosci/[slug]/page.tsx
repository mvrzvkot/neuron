import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Calendar, User } from "lucide-react"
import Link from "next/link"
import { createClient } from "@/lib/supabase/server"
import { notFound } from "next/navigation"
import type { Metadata } from "next"

type Props = {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const supabase = await createClient()

  const { data: post } = await supabase.from("news").select("title, excerpt").eq("slug", slug).single()

  if (!post) {
    return {
      title: "Nie znaleziono - KNFM neuron",
    }
  }

  return {
    title: `${post.title} - KNFM neuron`,
    description: post.excerpt || post.title,
  }
}

export default async function NewsPostPage({ params }: Props) {
  const { slug } = await params
  const supabase = await createClient()

  const { data: post, error } = await supabase.from("news").select("*").eq("slug", slug).single()

  if (error || !post) {
    console.error("[v0] Error fetching post:", error)
    notFound()
  }

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-4xl">
          <Button asChild variant="ghost" className="gap-2 mb-8">
            <Link href="/aktualnosci">
              <ArrowLeft className="h-4 w-4" />
              Powrót do aktualności
            </Link>
          </Button>

          <article>
            {post.featured_image && (
              <div className="mb-8 aspect-video overflow-hidden rounded-xl">
                <img
                  src={post.featured_image || "/placeholder.svg"}
                  alt={post.title}
                  className="h-full w-full object-cover"
                />
              </div>
            )}

            <header className="mb-8">
              <h1 className="mb-4 text-4xl font-bold tracking-tight md:text-5xl text-balance">{post.title}</h1>

              <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  <time dateTime={post.published_at}>
                    {new Date(post.published_at).toLocaleDateString("pl-PL", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </time>
                </div>
                {post.author_name && (
                  <div className="flex items-center gap-2">
                    <User className="h-4 w-4" />
                    <span>{post.author_name}</span>
                  </div>
                )}
              </div>
            </header>

            <Card className="border-border/50">
              <CardContent className="prose prose-slate dark:prose-invert max-w-none p-8 md:p-12">
                <div className="whitespace-pre-wrap text-foreground/90 leading-relaxed">{post.content}</div>
              </CardContent>
            </Card>
          </article>

          <div className="mt-12 flex justify-center">
            <Button asChild size="lg">
              <Link href="/aktualnosci">Zobacz wszystkie aktualności</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
