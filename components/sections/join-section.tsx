import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Check, Mail, MessageSquare } from "lucide-react"
import { createClient } from "@/lib/supabase/server"

export async function JoinSection() {
  const supabase = await createClient()

  const { data: content } = await supabase.from("homepage_content").select("*").eq("section_key", "join").single()

  const joinData = {
    title: content?.title || "Dołącz do nas",
    description:
      content?.content ||
      "Jesteś studentem zainteresowanym fizyką medyczną? Chcesz rozwijać swoje umiejętności w przełomowych projektach badawczych?",
  }

  const benefits = [
    "Udział w rzeczywistych projektach badawczych",
    "Współpraca z doświadczonymi naukowcami",
    "Dostęp do nowoczesnego sprzętu diagnostycznego",
    "Możliwość publikacji wyników badań",
    "Rozwój umiejętności praktycznych i teoretycznych",
    "Networking ze środowiskiem naukowym",
    "Doświadczenie w pracy zespołowej",
    "Wsparcie w rozwoju kariery naukowej",
  ]

  return (
    <section id="dolacz" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-4xl">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl text-balance">{joinData.title}</h2>
            <p className="text-lg text-muted-foreground text-pretty">{joinData.description}</p>
          </div>

          <Card className="border-primary/20 mb-8">
            <CardContent className="p-8 md:p-12">
              <h3 className="mb-6 text-2xl font-bold">Co zyskujesz?</h3>
              <div className="grid gap-3 md:grid-cols-2">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-primary/10">
                      <Check className="h-4 w-4 text-primary" />
                    </div>
                    <span className="text-sm text-foreground/90">{benefit}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="grid gap-6 md:grid-cols-2">
            <Card>
              <CardContent className="p-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                  <MessageSquare className="h-6 w-6 text-primary" />
                </div>
                <h3 className="mb-2 text-xl font-semibold">Napisz do nas</h3>
                <p className="mb-4 text-sm text-muted-foreground">
                  Wyślij nam wiadomość na Facebooku lub napisz e-mail. Odpowiemy na wszystkie pytania dotyczące
                  rekrutacji.
                </p>
                <Button asChild variant="outline" className="w-full gap-2 bg-transparent">
                  <a href="https://www.facebook.com/knf.uwb" target="_blank" rel="noopener noreferrer">
                    <MessageSquare className="h-4 w-4" />
                    Messenger
                  </a>
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-secondary/10">
                  <Mail className="h-6 w-6 text-secondary" />
                </div>
                <h3 className="mb-2 text-xl font-semibold">Przyjdź na spotkanie</h3>
                <p className="mb-4 text-sm text-muted-foreground">
                  Odwiedzamy regularnie organizowane spotkania. To najlepszy sposób, aby poznać zespół i dowiedzieć się
                  więcej.
                </p>
                <Button className="w-full gap-2">
                  <Mail className="h-4 w-4" />
                  Skontaktuj się z nami
                </Button>
              </CardContent>
            </Card>
          </div>

          <div className="mt-8 rounded-lg border border-primary/20 bg-primary/5 p-6 text-center">
            <p className="text-sm text-foreground/80">
              <strong>
                Rekrutacja jest otwarta przez cały rok akademicki. Nie ma ścisłych terminów - możesz dołączyć, kiedy
                tylko będziesz gotowy!
              </strong>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
