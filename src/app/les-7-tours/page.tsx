"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { InscriptionDialog } from "@/components/InscriptionDialog";
import Link from "next/link";

const triangulumData = [
  { tour: 1, offert: "21€", recu: "63€", prochain: "63€", avoir: "0€" },
  { tour: 2, offert: "63€", recu: "189€", prochain: "100€", avoir: "89€" },
  { tour: 3, offert: "100€", recu: "300€", prochain: "200€", avoir: "100€" },
  { tour: 4, offert: "200€", recu: "600€", prochain: "500€", avoir: "100€" },
  { tour: 5, offert: "500€", recu: "1'500€", prochain: "1'000€", avoir: "500€" },
  { tour: 6, offert: "1'000€", recu: "3'000€", prochain: "2'000€", avoir: "1'000€" },
  { tour: 7, offert: "2'000€", recu: "6'000€", prochain: "FIN", avoir: "6'000€" },
];

const pleiadeData = [
  { tour: 1, offert: "21€", recu: "147€", prochain: "100€", avoir: "47€" },
  { tour: 2, offert: "100€", recu: "700€", prochain: "500€", avoir: "200€" },
  { tour: 3, offert: "500€", recu: "3'500€", prochain: "2'000€", avoir: "1'500€" },
  { tour: 4, offert: "2'000€", recu: "14'000€", prochain: "10'000€", avoir: "4'000€" },
  { tour: 5, offert: "10'000€", recu: "70'000€", prochain: "50'000€", avoir: "20'000€" },
  { tour: 6, offert: "50'000€", recu: "350'000€", prochain: "200'000€", avoir: "150'000€" },
  { tour: 7, offert: "200'000€", recu: "1'400'000€", prochain: "FIN", avoir: "1'400'000€" },
];

export default function Les7Tours() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  return (
    <main className="min-h-screen pt-24">
      {/* Header */}
      <section className="gradient-dark py-16">
        <div className="container mx-auto px-4">
          <Link href="/" className="text-primary hover:underline mb-4 inline-block">
            ← Retour à l'accueil
          </Link>
          <h1 className="text-4xl md:text-5xl font-bold text-center">
            <span className="text-primary">Les 7 Tours</span>
            <span className="text-white"> : Fonctionnement Des Étapes</span>
          </h1>
        </div>
      </section>

      {/* Principe de base */}
      <section className="gradient-light py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-primary text-center mb-8">
              Principe de Base
            </h2>

            <div className="bg-white/50 backdrop-blur rounded-2xl p-8 shadow-lg">
              <p className="text-gray-700 text-lg text-center mb-6">
                Le système <strong className="text-primary">7 Ensemble</strong> fonctionne sur <strong>7 tours progressifs</strong>.
                À chaque tour, les montants évoluent, mais l'idée reste la même :
              </p>
              <p className="text-center text-xl font-bold text-gray-800 mb-8">
                tout le monde contribue, tout le monde avance.
              </p>

              <div className="space-y-4">
                <p className="text-center">
                  <span className="text-primary">Votre </span>
                  <span className="font-bold text-xl bg-primary/10 px-3 py-1 rounded-lg">Alcyone</span>
                  <span className="text-primary"> est la personne à qui vous offrez votre contribution à chaque tour.</span>
                </p>
                <p className="text-center">
                  <span className="text-secondary">Votre Constellation </span>
                  <span className="font-bold text-xl bg-secondary/10 px-3 py-1 rounded-lg">La Pléiade</span>
                  <span className="text-secondary"> est le cercle de personnes qui vous soutiennent en retour.</span>
                </p>
              </div>

              <p className="text-gray-600 text-center mt-8">
                Ce système crée un mouvement harmonieux, simple et puissant :
                vous offrez à une personne que nous appelons Alcyone, et l'on reçoit de sa Constellation.
                Chacun avance, chacun rayonne, chacun construit sa propre évolution financière.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Tableaux */}
      <section className="gradient-dark py-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
            {/* Triangulum */}
            <div className="bg-white/5 backdrop-blur rounded-2xl overflow-hidden border border-primary/20">
              <div className="bg-gradient-to-r from-accent to-pink-500 py-4 px-6">
                <h3 className="text-2xl font-bold text-white text-center">Triangulum</h3>
              </div>
              <div className="p-4 overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="text-muted-foreground text-sm">
                      <th className="py-2 px-3">Tour</th>
                      <th className="py-2 px-3">Offert</th>
                      <th className="py-2 px-3">Reçu</th>
                      <th className="py-2 px-3">Prochain</th>
                      <th className="py-2 px-3">Avoir</th>
                    </tr>
                  </thead>
                  <tbody>
                    {triangulumData.map((row) => (
                      <tr key={row.tour} className="border-t border-white/10">
                        <td className="py-3 px-3 text-center text-white">{row.tour}</td>
                        <td className="py-3 px-3 text-center text-primary">{row.offert}</td>
                        <td className="py-3 px-3 text-center text-secondary">{row.recu}</td>
                        <td className="py-3 px-3 text-center text-accent">{row.prochain}</td>
                        <td className="py-3 px-3 text-center text-green-400">{row.avoir}</td>
                      </tr>
                    ))}
                    <tr className="border-t-2 border-accent bg-accent/10">
                      <td colSpan={4} className="py-3 px-3 font-bold text-white">Montant total</td>
                      <td className="py-3 px-3 text-center font-bold text-2xl text-accent">7'789€</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* La Pléiade */}
            <div className="bg-white/5 backdrop-blur rounded-2xl overflow-hidden border border-secondary/20">
              <div className="bg-gradient-to-r from-primary to-secondary py-4 px-6">
                <h3 className="text-2xl font-bold text-white text-center">Les Pléiades</h3>
              </div>
              <div className="p-4 overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="text-muted-foreground text-sm">
                      <th className="py-2 px-3">Tour</th>
                      <th className="py-2 px-3">Offert</th>
                      <th className="py-2 px-3">Reçu</th>
                      <th className="py-2 px-3">Prochain</th>
                      <th className="py-2 px-3">Avoir</th>
                    </tr>
                  </thead>
                  <tbody>
                    {pleiadeData.map((row) => (
                      <tr key={row.tour} className="border-t border-white/10">
                        <td className="py-3 px-3 text-center text-white">{row.tour}</td>
                        <td className="py-3 px-3 text-center text-primary">{row.offert}</td>
                        <td className="py-3 px-3 text-center text-secondary">{row.recu}</td>
                        <td className="py-3 px-3 text-center text-accent">{row.prochain}</td>
                        <td className="py-3 px-3 text-center text-green-400">{row.avoir}</td>
                      </tr>
                    ))}
                    <tr className="border-t-2 border-secondary bg-secondary/10">
                      <td colSpan={4} className="py-3 px-3 font-bold text-white">Montant total</td>
                      <td className="py-3 px-3 text-center font-bold text-2xl text-secondary">1'575'747€</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Explication des colonnes */}
      <section className="gradient-light py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-accent text-center mb-12">
            Explication des Colonnes
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            <div className="bg-white rounded-xl p-6 shadow-lg">
              <h3 className="text-xl font-bold text-primary mb-3">Offert</h3>
              <p className="text-gray-600">
                Montant Offert à votre <strong>Alcyone</strong> à chaque tour
              </p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-lg">
              <h3 className="text-xl font-bold text-secondary mb-3">Reçu</h3>
              <p className="text-gray-600">
                Montant reçu de votre <strong>Constellation</strong> par tour
              </p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-lg">
              <h3 className="text-xl font-bold text-accent mb-3">Prochain</h3>
              <p className="text-gray-600">
                Montant à Offrir à votre <strong>Alcyone</strong> pour le tour suivant
              </p>
            </div>
            <div className="bg-white rounded-xl p-6 shadow-lg">
              <h3 className="text-xl font-bold text-green-600 mb-3">Avoir</h3>
              <p className="text-gray-600">
                Montant pour vous faire plaisir, commencer à Exister. Soyez Heureux !
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Information importante */}
      <section className="gradient-dark py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto bg-accent/10 border border-accent/30 rounded-2xl p-8">
            <h3 className="text-xl font-bold text-accent mb-4">Information importante</h3>
            <p className="text-white/90 leading-relaxed">
              Ce système fonctionne grâce à la participation continue de nouveaux{" "}
              <span className="font-bold text-primary">Alcyone</span>.
              Comme toute association caritative ou fondation qui a besoin de nouveaux donateurs pour continuer ses recherches,
              7 Ensemble nécessite un flux constant de participants. Il n'y a pas de miracle :{" "}
              <span className="font-bold text-primary">7 Ensemble</span>, c'est ensemble que nous avançons, pas seuls.
            </p>
            <p className="text-white/70 mt-4 text-sm">
              Cette logique s'applique partout : les commerces ont besoin de nouveaux clients pour survivre.
              C'est la réalité de tout système d'entraide collective.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="gradient-hero py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-8">
            Prêt à commencer votre ascension ?
          </h2>
          <Button
            onClick={() => setIsDialogOpen(true)}
            size="lg"
            className="bg-gradient-to-r from-secondary to-accent text-white font-bold text-xl px-12 py-8 glow-accent"
          >
            🚀 Créer Ma Constellation Maintenant !
          </Button>
        </div>
      </section>

      <InscriptionDialog open={isDialogOpen} onOpenChange={setIsDialogOpen} />
    </main>
  );
}
