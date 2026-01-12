import { Card, CardContent } from "@/components/ui/card"
import { Award, GraduationCap, Users2, Mail } from "lucide-react"
import { createClient } from "@/lib/supabase/server"
import Image from "next/image"

export async function MembersSection() {
  const supabase = await createClient()

  const { data: members } = await supabase.from("team_members").select("*").eq("is_visible", true).order("order_index")

  const stats = [
    {
      icon: Users2,
      value: "25+",
      label: "Aktywnych członków",
    },
    {
      icon: GraduationCap,
      value: "10+",
      label: "Kierunków studiów",
    },
    {
      icon: Award,
      value: "5+",
      label: "Publikacji naukowych",
    },
  ]

  return (
    <section id="czlonkowie" className="py-24">
      <div className="container mx-auto px-4">
        <div className="mb-16 text-center">
          <h2 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl text-balance">Nasz zespół</h2>
          <p className="mx-auto max-w-2xl text-lg text-muted-foreground text-pretty">
            Jesteśmy grupą pasjonatów nauki z różnych kierunków studiów, połączonych wspólną pasją do fizyki medycznej
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3 mb-16">
          {stats.map((stat) => {
            const Icon = stat.icon
            return (
              <Card key={stat.label} className="border-border/50 text-center">
                <CardContent className="pt-6">
                  <div className="mb-4 flex justify-center">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                      <Icon className="h-8 w-8 text-primary" />
                    </div>
                  </div>
                  <div className="mb-2 text-4xl font-bold text-primary">{stat.value}</div>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {members && members.length > 0 && (
          <div className="mb-16">
            <h3 className="mb-8 text-2xl font-bold text-center">Zarząd i kluczowi członkowie</h3>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {members.map((member) => (
                <Card key={member.id} className="border-border/50">
                  <CardContent className="pt-6">
                    <div className="flex items-start gap-4">
                      {member.image_url ? (
                        <div className="relative h-16 w-16 flex-shrink-0 overflow-hidden rounded-full bg-muted">
                          <Image
                            src={member.image_url || "/placeholder.svg"}
                            alt={member.name}
                            fill
                            className="object-cover"
                          />
                        </div>
                      ) : (
                        <div className="flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-full bg-primary/10">
                          <Users2 className="h-8 w-8 text-primary" />
                        </div>
                      )}
                      <div className="flex-1 min-w-0">
                        <h4 className="font-semibold text-lg">{member.name}</h4>
                        <p className="text-sm text-primary mb-2">{member.role}</p>
                        {member.bio && <p className="text-xs text-muted-foreground line-clamp-2">{member.bio}</p>}
                        {member.email && (
                          <a
                            href={`mailto:${member.email}`}
                            className="mt-2 inline-flex items-center gap-1 text-xs text-primary hover:underline"
                          >
                            <Mail className="h-3 w-3" />
                            Kontakt
                          </a>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        <Card className="border-primary/20 bg-gradient-to-br from-primary/5 to-accent/5">
          <CardContent className="p-8 md:p-12">
            <h3 className="mb-6 text-2xl font-bold text-center">Kto może dołączyć?</h3>
            <div className="grid gap-6 md:grid-cols-2">
              <div>
                <h4 className="mb-3 font-semibold">Idealni kandydaci:</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Studenci fizyki, medycyny, inżynierii biomedycznej</li>
                  <li>• Studenci informatyki zainteresowani przetwarzaniem obrazów</li>
                  <li>• Osoby zainteresowane diagnostyką medyczną</li>
                  <li>• Pasjonaci neuronauków i neuroobrazowania</li>
                </ul>
              </div>
              <div>
                <h4 className="mb-3 font-semibold">Mile widziane umiejętności:</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li>• Podstawowa znajomość programowania (Python, MATLAB)</li>
                  <li>• Zainteresowanie analizą danych medycznych</li>
                  <li>• Chęć nauki obsługi sprzętu pomiarowego</li>
                  <li>• Umiejętność pracy w zespole</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
