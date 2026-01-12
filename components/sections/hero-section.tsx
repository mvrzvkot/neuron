import { Button } from "@/components/ui/button"
import { ArrowRight, Brain, Microscope } from "lucide-react"
import Link from "next/link"
import { createClient } from "@/lib/supabase/server"

export async function HeroSection() {
  const supabase = await createClient()

  const { data: content } = await supabase.from("homepage_content").select("*").eq("section_key", "hero").single()

  const heroData = {
    title: content?.title || 'Koło Naukowe Fizyki Medycznej "neuron"',
    subtitle: content?.subtitle || "Fizyka Medyczna • Diagnostyka Obrazowa",
    description:
      content?.content ||
      "Rozwijamy wiedzę w zakresie fizyki medycznej, diagnostyki obrazowej i metod diagnostycznych. Prowadzimy przełomowe badania w obszarze neuroobrazowania i diagnostyki neurologicznej.",
    cta_primary: content?.cta_text || "Dołącz do nas",
    cta_secondary: "Nasze projekty",
  }

  return (
    <section className="relative overflow-hidden hero-gradient">
      {/* Decorative background elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 left-1/4 h-64 w-64 rounded-full bg-primary/10 blur-3xl animate-pulse-glow" />
        <div
          className="absolute bottom-1/3 right-1/4 h-80 w-80 rounded-full bg-accent/10 blur-3xl animate-pulse-glow"
          style={{ animationDelay: "1s" }}
        />
      </div>

      <div className="container mx-auto px-4 py-24 md:py-32">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-2 text-sm">
              <Brain className="h-4 w-4 text-primary" />
              <span className="text-foreground/80">{heroData.subtitle}</span>
            </div>

            <h1 className="text-4xl font-bold tracking-tight text-balance md:text-6xl">{heroData.title}</h1>

            <p className="text-lg text-muted-foreground text-pretty md:text-xl">{heroData.description}</p>

            <div className="flex flex-col gap-4 sm:flex-row">
              <Button asChild size="lg" className="gap-2">
                <Link href="#dolacz">
                  {heroData.cta_primary}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="gap-2 bg-transparent">
                <Link href="#projekty">
                  <Microscope className="h-4 w-4" />
                  {heroData.cta_secondary}
                </Link>
              </Button>
            </div>
          </div>

          <div className="relative">
            <div className="relative aspect-square overflow-hidden rounded-2xl border bg-muted">
              <img
                src="/medical-physics-mri-brain-neural-network-visualiza.jpg"
                alt="Wizualizacja sieci neuronowej i obrazowanie MRI"
                className="h-full w-full object-cover"
              />
            </div>
            {/* Floating cards */}
            <div className="absolute -bottom-6 -left-6 rounded-xl border bg-card p-4 shadow-lg">
              <div className="text-3xl font-bold text-primary">DWI MRI</div>
              <div className="text-sm text-muted-foreground">Wysokorozdzielcze obrazowanie</div>
            </div>
            <div className="absolute -top-6 -right-6 rounded-xl border bg-card p-4 shadow-lg">
              <div className="text-3xl font-bold text-secondary">VEP</div>
              <div className="text-sm text-muted-foreground">Potencjały wywołane</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
