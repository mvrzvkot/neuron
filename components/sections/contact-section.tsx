import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Facebook, Mail, MapPin } from "lucide-react"
import { createClient } from "@/lib/supabase/server"

export async function ContactSection() {
  const supabase = await createClient()

  const { data: content } = await supabase.from("homepage_content").select("*").eq("section_key", "contact").single()

  const contactData = {
    title: content?.title || "Kontakt",
    description: content?.subtitle || "Masz pytania? Skontaktuj się z nami!",
    facebook_url: "https://www.facebook.com/knf.uwb",
  }

  return (
    <section id="kontakt" className="py-24">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-4xl">
          <div className="mb-12 text-center">
            <h2 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl text-balance">{contactData.title}</h2>
            <p className="text-lg text-muted-foreground text-pretty">{contactData.description}</p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            <Card className="border-border/50">
              <CardContent className="p-6 text-center">
                <div className="mb-4 flex justify-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10">
                    <Facebook className="h-6 w-6 text-primary" />
                  </div>
                </div>
                <h3 className="mb-2 font-semibold">Facebook</h3>
                <p className="mb-4 text-sm text-muted-foreground">Śledź nas i pisz do nas na Messengerze</p>
                <Button asChild variant="outline" size="sm" className="w-full bg-transparent">
                  <a href={contactData.facebook_url} target="_blank" rel="noopener noreferrer">
                    Odwiedź stronę
                  </a>
                </Button>
              </CardContent>
            </Card>

            <Card className="border-border/50">
              <CardContent className="p-6 text-center">
                <div className="mb-4 flex justify-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-secondary/10">
                    <Mail className="h-6 w-6 text-secondary" />
                  </div>
                </div>
                <h3 className="mb-2 font-semibold">E-mail</h3>
                <p className="mb-4 text-sm text-muted-foreground">Wyślij nam wiadomość e-mail</p>
                <Button variant="outline" size="sm" className="w-full bg-transparent">
                  Napisz do nas
                </Button>
              </CardContent>
            </Card>

            <Card className="border-border/50">
              <CardContent className="p-6 text-center">
                <div className="mb-4 flex justify-center">
                  <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10">
                    <MapPin className="h-6 w-6 text-accent" />
                  </div>
                </div>
                <h3 className="mb-2 font-semibold">Spotkania</h3>
                <p className="mb-4 text-sm text-muted-foreground">Informacje o spotkaniach na Facebooku</p>
                <Button asChild variant="outline" size="sm" className="w-full bg-transparent">
                  <a href={contactData.facebook_url} target="_blank" rel="noopener noreferrer">
                    Zobacz terminarz
                  </a>
                </Button>
              </CardContent>
            </Card>
          </div>

          <Card className="mt-8 border-primary/20 bg-gradient-to-br from-primary/5 to-accent/5">
            <CardContent className="p-8 text-center">
              <h3 className="mb-3 text-xl font-bold">Zostańmy w kontakcie</h3>
              <p className="text-sm text-muted-foreground">
                Zapraszamy do śledzenia naszych działań na Facebooku. Regularnie publikujemy informacje o spotkaniach,
                projektach badawczych i osiągnięciach członków koła.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
