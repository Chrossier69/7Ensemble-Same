"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { InscriptionDialog } from "@/components/InscriptionDialog";
import Link from "next/link";

export default function Home() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [dialogOption, setDialogOption] = useState<"3" | "7">("7");

  const openDialogWithOption = (option: "3" | "7") => {
    setDialogOption(option);
    setIsDialogOpen(true);
  };

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="gradient-hero min-h-screen flex items-center justify-center pt-24 pb-16">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-7xl font-bold mb-6">
            <span className="text-white">7</span>
            <span className="text-primary"> Ensemble</span>
          </h1>

          <p className="text-xl md:text-2xl text-accent mb-4">
            Qui, avec 21€, a changé ma vie
          </p>

          <p className="text-lg text-white/80 max-w-2xl mx-auto mb-8">
            Une plateforme conçue pour que tout le monde puisse vivre et profiter des bons moments de la vie en famille,
            sans avoir à se soucier si demain, ils auront de quoi payer leurs factures
          </p>

          {/* Big number */}
          <div className="mb-6">
            <span className="text-6xl md:text-8xl font-bold text-gradient">
              1'575'747€
            </span>
            <p className="text-white/70 mt-2">
              Votre destination finale avec seulement 21€ de départ
            </p>
          </div>

          {/* Risk badge */}
          <div className="inline-block bg-accent/20 border border-accent/40 rounded-full px-6 py-2 mb-8">
            <span className="text-accent font-semibold">À RISQUE ZÉRO POUR VOUS</span>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              onClick={() => openDialogWithOption("3")}
              variant="outline"
              className="border-accent text-accent hover:bg-accent hover:text-white text-lg px-8 py-6"
            >
              Commencer avec 3 personnes
            </Button>
            <Button
              onClick={() => openDialogWithOption("7")}
              className="bg-gradient-to-r from-primary to-secondary hover:from-primary/90 hover:to-secondary/90 text-white text-lg px-8 py-6"
            >
              Commencer avec 7 personnes
            </Button>
          </div>

          <p className="text-accent/80 text-sm mt-4">
            En ligne, ça va très très vite ! Un message WhatsApp et c'est parti !
          </p>
        </div>
      </section>

      {/* Principe Section */}
      <section id="principe" className="gradient-light py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-accent mb-8">
              Pourquoi 21€ et pourquoi 7 ?
            </h2>

            <div className="space-y-4 text-gray-700">
              <p className="text-lg">
                <strong className="text-primary">Le chiffre 7 = puissance spirituelle et une symbolique énorme</strong>
              </p>
              <p className="text-accent">
                <strong>Le 3 = force universelle (3 × 7 = 21, et 2+1 = 3)</strong>
              </p>
              <p className="text-gray-600">
                Ce ne sont pas des montants choisis au hasard, c'est de la pure énergie mathématique !
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Constellation Section */}
      <section className="gradient-dark py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-white mb-4">
            Votre Constellation : Le Réseau Qui Vous Suivra À Vie
          </h2>

          {/* Visual constellation */}
          <div className="flex justify-center items-center gap-8 md:gap-16 my-12">
            {/* Triangulum */}
            <div className="text-center">
              <div className="relative w-32 h-32 mx-auto mb-4">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-8 bg-primary rounded-full glow-primary" />
                <div className="absolute bottom-0 left-2 w-8 h-8 bg-primary/70 rounded-full" />
                <div className="absolute bottom-0 right-2 w-8 h-8 bg-primary/70 rounded-full" />
                {/* Lines */}
                <svg className="absolute inset-0 w-full h-full">
                  <line x1="64" y1="16" x2="20" y2="112" stroke="hsl(174, 72%, 56%)" strokeWidth="2" strokeOpacity="0.5" />
                  <line x1="64" y1="16" x2="108" y2="112" stroke="hsl(174, 72%, 56%)" strokeWidth="2" strokeOpacity="0.5" />
                  <line x1="20" y1="112" x2="108" y2="112" stroke="hsl(174, 72%, 56%)" strokeWidth="2" strokeOpacity="0.5" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-accent mb-1">Triangulum</h3>
              <p className="text-muted-foreground">3 personnes</p>
              <p className="text-primary font-semibold mt-2">Gain: 7'789€</p>
            </div>

            {/* La Pléiade */}
            <div className="text-center">
              <div className="relative w-40 h-32 mx-auto mb-4">
                {/* 7 stars arrangement */}
                <div className="absolute top-2 left-1/2 -translate-x-1/2 w-6 h-6 bg-yellow-400 rounded-full star" style={{ animationDelay: "0s" }} />
                <div className="absolute top-6 left-4 w-6 h-6 bg-yellow-400 rounded-full star" style={{ animationDelay: "0.5s" }} />
                <div className="absolute top-6 right-4 w-6 h-6 bg-yellow-400 rounded-full star" style={{ animationDelay: "1s" }} />
                <div className="absolute top-14 left-8 w-6 h-6 bg-yellow-400 rounded-full star" style={{ animationDelay: "1.5s" }} />
                <div className="absolute top-14 right-8 w-6 h-6 bg-yellow-400 rounded-full star" style={{ animationDelay: "2s" }} />
                <div className="absolute bottom-2 left-12 w-6 h-6 bg-yellow-400 rounded-full star" style={{ animationDelay: "2.5s" }} />
                <div className="absolute bottom-2 right-12 w-6 h-6 bg-yellow-400 rounded-full star" style={{ animationDelay: "3s" }} />
              </div>
              <h3 className="text-xl font-bold text-secondary mb-1">La Pléiade</h3>
              <p className="text-muted-foreground">7 personnes</p>
              <p className="text-secondary font-semibold mt-2">Gain: 1'575'747€</p>
            </div>
          </div>

          <p className="text-center text-accent max-w-2xl mx-auto">
            Une fois votre Constellation créée, chaque tour peut durer UNE SEMAINE !
          </p>
          <p className="text-center text-muted-foreground mt-2">
            Le plus long, c'est le premier tour. Après, ça va très très vite !
          </p>

          {/* Cards */}
          <div className="grid md:grid-cols-3 gap-6 mt-12 max-w-4xl mx-auto">
            <div className="gradient-card rounded-2xl p-6 text-center border border-primary/20">
              <div className="text-4xl mb-4">💝</div>
              <h4 className="text-white font-semibold mb-2">Vous Aidez</h4>
              <p className="text-3xl font-bold text-primary">21€</p>
              <p className="text-muted-foreground text-sm mt-2">à une personne dans le besoin</p>
            </div>

            <div className="gradient-card rounded-2xl p-6 text-center border border-secondary/20">
              <div className="text-4xl mb-4">⭐</div>
              <h4 className="text-white font-semibold mb-2">Vous Recevez</h4>
              <p className="text-3xl font-bold text-secondary">147€</p>
              <p className="text-muted-foreground text-sm mt-2">de 7 personnes (21€ chacune)</p>
            </div>

            <div className="gradient-card rounded-2xl p-6 text-center border border-accent/20">
              <div className="text-4xl mb-4">🎉</div>
              <h4 className="text-white font-semibold mb-2">Vous Gardez</h4>
              <p className="text-3xl font-bold text-accent">47€ nets</p>
              <p className="text-muted-foreground text-sm mt-2">Vous avez déjà doublé votre mise !</p>
            </div>
          </div>
        </div>
      </section>

      {/* Two Options Section */}
      <section className="gradient-light py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-accent mb-12">
            🌟 DEUX POSSIBILITÉS POUR COMMENCER 🌟
          </h2>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Option 3 */}
            <div className="bg-gradient-to-br from-pink-100 to-pink-200 rounded-2xl p-8 text-center shadow-lg">
              <h3 className="text-2xl font-bold text-accent mb-2">Option 3 Personnes</h3>
              <p className="text-gray-600 mb-4">Pour ceux qui trouvent 7 "beaucoup"</p>
              <p className="text-4xl font-bold text-primary mb-4">Gain total : 7'789€</p>
              <p className="text-gray-600 text-sm">
                Une fois que vous voyez que ça marche, vous passez au 7 !
              </p>
            </div>

            {/* Option 7 */}
            <div className="bg-gradient-to-br from-teal-100 to-cyan-200 rounded-2xl p-8 text-center shadow-lg">
              <h3 className="text-2xl font-bold text-secondary mb-2">Option 7 Personnes</h3>
              <p className="text-gray-600 mb-4">Pour les audacieux qui veulent tout</p>
              <p className="text-4xl font-bold text-secondary mb-4">Gain total : 1'575'747€</p>
              <p className="text-gray-600 text-sm">
                La voie royale vers la liberté financière !
              </p>
            </div>
          </div>

          <p className="text-center text-primary font-semibold mt-8">
            En ligne, c'est ULTRA RAPIDE : un message WhatsApp, un lien de paiement, et c'est parti ! 🚀
          </p>

          <div className="text-center mt-8 bg-accent/10 border border-accent/30 rounded-xl py-4 px-6 inline-block mx-auto">
            <p className="text-accent font-semibold">
              ⚠️ CE N'EST QUE LE DÉBUT ! ⚠️
            </p>
            <p className="text-gray-600 text-sm mt-1">
              147€, c'est juste pour prouver que ça marche. Les VRAIS gains viennent avec les tours suivants !
            </p>
          </div>
        </div>
      </section>

      {/* 7 Tours Preview */}
      <section className="gradient-dark py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center text-white mb-4">
            Les 7 Tours Magiques : Votre Ascension Vers la Prospérité
          </h2>
          <p className="text-center text-accent mb-12 max-w-2xl mx-auto">
            Préparez-vous à découvrir comment <strong>21€ se transforment en 1'575'747€</strong> grâce à
            la puissance exponentielle de notre système !
          </p>

          <div className="flex justify-center mb-8">
            <Link href="/les-7-tours">
              <Button className="bg-gradient-to-r from-secondary to-accent text-white">
                🔮 Voir le détail des 7 Tours
              </Button>
            </Link>
          </div>

          {/* Tours grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-4 max-w-6xl mx-auto">
            {[
              { tour: 1, name: "L'Éveil", amount: "147€" },
              { tour: 2, name: "L'Élan", amount: "700€" },
              { tour: 3, name: "La Percée", amount: "3'500€" },
              { tour: 4, name: "L'Envol", amount: "14'000€" },
              { tour: 5, name: "La Puissance", amount: "70'000€" },
              { tour: 6, name: "L'Excellence", amount: "350'000€" },
              { tour: 7, name: "L'Apothéose", amount: "1'400'000€" },
            ].map((item, index) => (
              <div key={item.tour} className="text-center">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3 font-bold text-white"
                  style={{
                    background: `linear-gradient(135deg, hsl(${260 + index * 15}, 60%, 50%), hsl(${280 + index * 15}, 70%, 60%))`
                  }}
                >
                  {item.tour}
                </div>
                <p className="text-accent text-sm mb-1">Tour {item.tour} : {item.name}</p>
                <p className="text-primary font-bold">{item.amount}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Urgence Section */}
      <section id="urgence" className="bg-gradient-to-r from-accent/20 to-secondary/20 py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            ⚡ URGENCE : Chaque Jour de Retard Est un Jour de Liberté Financière en Moins ! ⚡
          </h2>

          <p className="text-accent mb-8 max-w-2xl mx-auto">
            L'heure est venue de transformer votre vie ! Pendant que vous hésitez, d'autres construisent déjà leur Constellation
            et récoltent leurs premiers gains.
          </p>

          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-12">
            <div className="bg-background/50 backdrop-blur rounded-xl p-6 text-center">
              <p className="text-4xl font-bold text-primary">47€</p>
              <p className="text-white font-semibold">Premier Gain</p>
              <p className="text-muted-foreground text-sm">Votre récompense immédiate dès la première semaine</p>
            </div>
            <div className="bg-background/50 backdrop-blur rounded-xl p-6 text-center">
              <p className="text-4xl font-bold text-secondary">7</p>
              <p className="text-white font-semibold">Jours Maximum</p>
              <p className="text-muted-foreground text-sm">Pour constituer votre Constellation complète</p>
            </div>
            <div className="bg-background/50 backdrop-blur rounded-xl p-6 text-center">
              <p className="text-4xl font-bold text-accent">100%</p>
              <p className="text-white font-semibold">Taux de Réussite</p>
              <p className="text-muted-foreground text-sm">Avec votre engagement et notre système</p>
            </div>
          </div>

          <Button
            onClick={() => setIsDialogOpen(true)}
            size="lg"
            className="bg-gradient-to-r from-accent to-secondary hover:from-accent/90 hover:to-secondary/90 text-white font-bold text-xl px-12 py-8"
          >
            🌟 Je Rejoins la Révolution Maintenant !
          </Button>

          <p className="text-white/70 italic mt-8 max-w-2xl mx-auto">
            "Entraidons-nous car ensemble, nous changerons le monde et éradiquerons la pauvreté."
          </p>
        </div>
      </section>

      {/* Risk Zero Section */}
      <section className="gradient-hero py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-8">
              <span className="text-red-500">❤️</span> Risque Zéro pour Vous <span className="text-red-500">❤️</span>
            </h2>

            <p className="text-white/90 mb-6">
              Je suis le seul à investir dans cette plateforme. Pas de frais cachés. Pas de commissions.
              Pas de système obscur. Pour lancer un mouvement d'entraide et de dignité. Juste un don volontaire de{" "}
              <span className="text-3xl font-bold text-primary">21€</span>
            </p>

            <p className="text-white/80 mb-8">
              Ce projet n'est pas un business. C'est une réponse à ce que je ne supporte plus :
              voir tant de gens finir chaque mois en négatif.
            </p>

            <div className="bg-white/10 backdrop-blur rounded-xl p-6 border border-white/20">
              <p className="text-accent font-semibold text-lg">
                Avec 7 Ensemble, il n'y aura plus de soucis de retraite et plus de vol !
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="gradient-dark py-20">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-8">
            Rejoignez la Révolution 7 Ensemble Dès Maintenant !
          </h2>

          <div className="text-6xl md:text-8xl font-bold text-gradient mb-4">
            1'575'747€
          </div>
          <p className="text-white/70 mb-12">Votre destination finale avec seulement 21€ de départ</p>

          <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto mb-12">
            <div className="gradient-card rounded-xl p-6 border border-primary/20">
              <p className="text-accent text-sm mb-2">Investissement Initial</p>
              <p className="text-2xl font-bold text-white">Seulement 21€</p>
              <p className="text-muted-foreground text-sm mt-1">pour changer votre vie</p>
            </div>
            <div className="gradient-card rounded-xl p-6 border border-secondary/20">
              <p className="text-primary text-sm mb-2">Premier Résultat</p>
              <p className="text-2xl font-bold text-white">47€ nets</p>
              <p className="text-muted-foreground text-sm mt-1">dès la première semaine</p>
            </div>
            <div className="gradient-card rounded-xl p-6 border border-accent/20">
              <p className="text-secondary text-sm mb-2">Potentiel Final</p>
              <p className="text-2xl font-bold text-white">Plus de 1,5 million d'euros</p>
              <p className="text-muted-foreground text-sm mt-1">à terme</p>
            </div>
          </div>

          <Button
            onClick={() => setIsDialogOpen(true)}
            size="lg"
            className="bg-gradient-to-r from-secondary to-accent hover:from-secondary/90 hover:to-accent/90 text-white font-bold text-xl px-12 py-8 glow-accent"
          >
            🌟 Ma Nouvelle VIE Commence Maintenant ! 🌟
          </Button>
        </div>
      </section>

      <InscriptionDialog
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        defaultOption={dialogOption}
      />
    </main>
  );
}
