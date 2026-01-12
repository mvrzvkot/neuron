import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Brain, Eye, Activity, CheckCircle2 } from 'lucide-react'
import { createClient } from "@/lib/supabase/server"

export async function ProjectsSection() {
  const supabase = await createClient()
  
  const { data: projectData } = await supabase
    .from("homepage_content")
    .select("*")
    .in("section_key", ["project_dwi", "project_vep"])
    .order("order_index")

  const projects = [
    {
      icon: Brain,
      title: projectData?.[0]?.title || "Diagnostyka neuralgii nerwu trójdzielnego",
      subtitle: projectData?.[0]?.subtitle || "DWI MRI w wysokiej rozdzielczości",
      status: "W trakcie realizacji",
      description: projectData?.[0]?.content || "Opracowujemy innowacyjną metodę diagnostyki neuralgii nerwu trójdzielnego z wykorzystaniem techniki DWI (Diffusion Weighted Imaging) w rezonansie magnetycznym.",
      goals: [
        "Obrazowanie nerwu trójdzielnego w wysokiej rozdzielczości",
        "Precyzyjne zlokalizowanie miejsca ucisku nerwu",
        "Zwiększenie dokładności diagnostyki",
        "Optymalizacja protokołów obrazowania MRI",
      ],
      impact: "Metoda umożliwi lepszą diagnostykę i planowanie leczenia pacjentów z neuralgią nerwu trójdzielnego, co może znacząco poprawić jakość ich życia.",
    },
    {
      icon: Eye,
      title: projectData?.[1]?.title || "VEP połączone z rezonansem magnetycznym",
      subtitle: projectData?.[1]?.subtitle || "Integracja technik diagnostycznych",
      status: "Faza badawcza",
      description: projectData?.[1]?.content || "Prowadzimy badania nad połączeniem rejestracji potencjałów wywołanych wzrokowo (VEP) z obrazowaniem rezonansu magnetycznego.",
      goals: [
        "Opracowanie protokołów kompatybilności elektromagnetycznej",
        "Synchronizacja pomiarów VEP z obrazowaniem MRI",
        "Analiza funkcjonalno-strukturalna drogi wzrokowej",
        "Walidacja metody w badaniach klinicznych",
      ],
      impact: "Połączenie tych dwóch technik pozwoli na jednoczesną ocenę struktury i funkcji układu wzrokowego, co jest przełomem w diagnostyce neurologicznej.",
    },
  ]

  return (
    <section id="projekty" className="py-24">
      <div className="container mx-auto px-4">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl text-balance">Projekty badawcze</h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground text-pretty">
            Realizujemy przełomowe projekty badawcze w obszarze diagnostyki medycznej i neuroobrazowania
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-2">
          {projects.map((project) => {
            const Icon = project.icon
            return (
              <Card key={project.title} className="border-border/50">
                <CardHeader>
                  <div className="mb-4 flex items-start justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <Badge variant="secondary">{project.status}</Badge>
                  </div>
                  <CardTitle className="text-2xl">{project.title}</CardTitle>
                  <CardDescription className="text-base">{project.subtitle}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <h4 className="mb-2 font-semibold text-sm text-muted-foreground uppercase tracking-wide">
                      Opis projektu
                    </h4>
                    <p className="text-foreground/90">{project.description}</p>
                  </div>

                  <div>
                    <h4 className="mb-3 font-semibold text-sm text-muted-foreground uppercase tracking-wide">
                      Cele badawcze
                    </h4>
                    <ul className="space-y-2">
                      {project.goals.map((goal, index) => (
                        <li key={index} className="flex items-start gap-2">
                          <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                          <span className="text-sm text-foreground/90">{goal}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-lg bg-primary/5 p-4 border border-primary/20">
                    <h4 className="mb-2 font-semibold flex items-center gap-2">
                      <Activity className="h-4 w-4 text-primary" />
                      Znaczenie projektu
                    </h4>
                    <p className="text-sm text-foreground/80">{project.impact}</p>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
