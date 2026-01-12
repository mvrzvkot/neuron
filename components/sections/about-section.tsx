import { Card, CardContent } from "@/components/ui/card"
import { Target, Users, Lightbulb, TrendingUp } from "lucide-react"
import { createClient } from "@/lib/supabase/server"

export async function AboutSection() {
  const supabase = await createClient()

  const { data: content } = await supabase.from("homepage_content").select("*").eq("section_key", "about").single()

  const aboutData = {
    title: content?.title || "O nas",
    description:
      content?.content ||
      'KNFM „neuron" to koło naukowe skupiające się na rozwijaniu wiedzy w zakresie fizyki medycznej, diagnostyki obrazowej i metod diagnostycznych',
  }

  const values = [
    {
      icon: Target,
      title: "Misja",
      description: "Rozwijanie wiedzy i umiejętności w zakresie fizyki medycznej oraz diagnostyki obrazowej",
    },
    {
      icon: Users,
      title: "Zespół",
      description: "Grupa pasjonatów nauki, studentów i badaczy pracujących nad innowacyjnymi projektami",
    },
    {
      icon: Lightbulb,
      title: "Innowacje",
      description: "Opracowywanie nowych metod diagnostycznych wykorzystujących najnowocześniejsze technologie",
    },
    {
      icon: TrendingUp,
      title: "Rozwój",
      description: "Stałe poszerzanie kompetencji poprzez udział w badaniach i konferencjach naukowych",
    },
  ]

  return (
    <section id="o-nas" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl text-balance">{aboutData.title}</h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground text-pretty">{aboutData.description}</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 mb-16">
          {values.map((value) => {
            const Icon = value.icon
            return (
              <Card key={value.title} className="border-border/50">
                <CardContent className="pt-6">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="mb-2 text-lg font-semibold">{value.title}</h3>
                  <p className="text-sm text-muted-foreground">{value.description}</p>
                </CardContent>
              </Card>
            )
          })}
        </div>

        <Card className="border-primary/20 bg-gradient-to-br from-primary/5 to-accent/5">
          <CardContent className="p-8 md:p-12">
            <h3 className="mb-4 text-2xl font-bold">Nasza działalność</h3>
            <div className="space-y-4 text-muted-foreground">
              <p>
                Członkowie koła uczestniczą w projekcie badawczym dotyczącym opracowania nowej metody diagnostyki
                neuralgii nerwu trójdzielnego z wykorzystaniem DWI MRI, umożliwiającej obrazowanie nerwu trójdzielnego w
                wysokiej rozdzielczości.
              </p>
              <p>
                Dodatkowo prowadzone są badania w zakresie VEP (Visual Evoked Potentials), a celem jest połączenie
                rejestracji VEP z rezonansem magnetycznym, co może otworzyć nowe możliwości w diagnostyce schorzeń
                neurologicznych.
              </p>
              <p>
                Współpracujemy z wiodącymi ośrodkami badawczymi i klinicznymi, co umożliwia nam dostęp do
                najnowocześniejszego sprzętu oraz udział w rzeczywistych projektach badawczych.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
