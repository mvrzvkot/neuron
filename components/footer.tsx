import Link from "next/link"
import Image from "next/image"
import { Facebook } from "lucide-react"

export function Footer() {
  return (
    <footer className="border-t bg-muted/30">
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <div className="mb-4">
              <Image src="/logo.png" alt="KNFM neuron logo" width={56} height={56} className="h-14 w-14" />
            </div>
            <p className="text-sm text-muted-foreground">Koło Naukowe Fizyki Medycznej „neuron"</p>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold">Nawigacja</h3>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="#o-nas" className="hover:text-primary transition-colors">
                  O nas
                </Link>
              </li>
              <li>
                <Link href="#projekty" className="hover:text-primary transition-colors">
                  Projekty
                </Link>
              </li>
              <li>
                <Link href="/aktualnosci" className="hover:text-primary transition-colors">
                  Aktualności
                </Link>
              </li>
              <li>
                <Link href="#kontakt" className="hover:text-primary transition-colors">
                  Kontakt
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 text-sm font-semibold">Kontakt</h3>
            <div className="space-y-4">
              <p className="text-sm text-muted-foreground">
                Śledź nas na Facebooku, aby być na bieżąco z naszymi działaniami
              </p>
              <a
                href="https://www.facebook.com/knf.uwb"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-primary hover:text-primary/80 transition-colors"
              >
                <Facebook className="h-5 w-5" />
                <span>facebook.com/knf.uwb</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} KNFM neuron. Wszystkie prawa zastrzeżone.</p>
        </div>
      </div>
    </footer>
  )
}
