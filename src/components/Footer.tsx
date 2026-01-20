import Link from "next/link";

export function Footer() {
  return (
    <footer className="bg-background border-t border-border py-8">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Logo & Description */}
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <span className="text-2xl font-bold">
                <span className="text-primary">7</span>
                <span className="text-white"> Ensemble</span>
              </span>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Un mouvement mondial où la solidarité devient une force économique,
              humaine et sociale.
            </p>
            <p className="text-muted-foreground text-sm mt-2">
              Avec tout mon amou<span className="text-red-500">❤️</span>
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="font-semibold text-primary mb-4">Navigation</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="text-muted-foreground hover:text-primary transition-colors">
                  Accueil
                </Link>
              </li>
              <li>
                <Link href="/les-7-tours" className="text-muted-foreground hover:text-primary transition-colors">
                  Les 7 Tours
                </Link>
              </li>
              <li>
                <Link href="/mission" className="text-muted-foreground hover:text-primary transition-colors">
                  Notre Mission
                </Link>
              </li>
            </ul>
          </div>

          {/* Légal */}
          <div>
            <h4 className="font-semibold text-primary mb-4">Informations</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/livre-blanc" className="text-muted-foreground hover:text-primary transition-colors">
                  Livre Blanc
                </Link>
              </li>
              <li>
                <Link href="/cgu" className="text-muted-foreground hover:text-primary transition-colors">
                  Conditions Générales
                </Link>
              </li>
              <li>
                <Link href="/confidentialite" className="text-muted-foreground hover:text-primary transition-colors">
                  Politique de Confidentialité
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-border mt-8 pt-8 text-center">
          <p className="text-muted-foreground text-sm">
            © {new Date().getFullYear()} 7 Ensemble. Tous droits réservés.
          </p>
          <p className="text-xs text-muted-foreground/60 mt-2">
            "Ici, on ne parle pas d'espoir. On rend à chacun sa place, ici sur Terre."
          </p>
        </div>
      </div>
    </footer>
  );
}
