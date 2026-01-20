"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { InscriptionDialog } from "@/components/InscriptionDialog";
import Link from "next/link";

const objectifs = [
  {
    icon: "👨‍👩‍👧‍👦",
    title: "Familles Heureuses",
    description: "Permettre à chaque famille de vivre sans stress financier, de profiter de la vie, de souffler enfin sans compter chaque franc.",
    color: "from-pink-400 to-rose-500",
  },
  {
    icon: "👴",
    title: "Retraités Dignes",
    description: "Offrir aux personnes âgées une fin de vie digne, sereine, après une existence entière de travail et de sacrifices.",
    color: "from-purple-400 to-violet-500",
  },
  {
    icon: "🏥",
    title: "Accès à la Santé",
    description: "Permettre à chacun d'accéder à la vraie santé, celle qui soigne, qui prévient, celle qu'on mérite tous même quand elle coûte cher.",
    color: "from-blue-400 to-cyan-500",
  },
  {
    icon: "✨",
    title: "Rêves Réalisés",
    description: "Que chacun puisse réaliser ses rêves, créer son entreprise, voyager, avancer, réaliser enfin ce qu'il a toujours porté en lui.",
    color: "from-yellow-400 to-orange-500",
  },
  {
    icon: "👶",
    title: "Avenir Assuré pour Nos Enfants",
    description: "Offrir à chaque enfant et ado un vrai départ dans la vie, une tirelire pour leur futur, un soutien pour leurs rêves.",
    color: "from-green-400 to-emerald-500",
  },
  {
    icon: "🌍",
    title: "Entraide Mondiale",
    description: "Créer une chaîne d'entraide planétaire où chaque être humain peut compter sur les autres, sans jugement et sans frontières.",
    color: "from-teal-400 to-cyan-500",
  },
  {
    icon: "🍽️",
    title: "À Manger Pour TOUS",
    description: "Gagnons cette bataille : qu'aucune personne, sur cette planète, ne se couche encore affamée.",
    color: "from-red-400 to-rose-500",
  },
];

export default function Mission() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  return (
    <main className="min-h-screen pt-24">
      {/* Hero */}
      <section className="gradient-dark py-16">
        <div className="container mx-auto px-4">
          <Link href="/" className="text-primary hover:underline mb-4 inline-block">
            ← Retour à l'accueil
          </Link>
          <h1 className="text-4xl md:text-5xl font-bold text-center">
            <span className="text-gradient">Notre Mission Révolutionnaire</span>
          </h1>
        </div>
      </section>

      {/* Intro */}
      <section className="gradient-hero py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <div className="bg-white/10 backdrop-blur rounded-2xl p-8 border border-white/20">
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">
                Merci 7 Ensemble ! Tu es enfin là, on t'attendait depuis tellement longtemps !
              </h2>
              <p className="text-white/80">
                Merci de penser aux citoyens ! Merci de créer une vraie solution d'entraide !
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Enfin une plateforme */}
      <section className="gradient-light py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="bg-gradient-to-br from-primary/10 to-secondary/10 rounded-2xl p-8 border border-primary/20">
              <h2 className="text-3xl font-bold text-accent text-center mb-6">
                Enfin une plateforme qui pense à NOUS !
              </h2>
              <p className="text-gray-700 text-center text-lg mb-4">
                Après des années d'attente, après avoir essayé tant de solutions qui ne marchent pas,
              </p>
              <p className="text-center">
                <span className="text-2xl font-bold text-primary">7 Ensemble</span>
                <span className="text-gray-700 text-lg"> arrive enfin pour révolutionner l'entraide mondiale !</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pourquoi j'ai créé */}
      <section className="gradient-dark py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-accent text-center mb-8">
              Pourquoi J'ai Créé 7 Ensemble
            </h2>

            <blockquote className="bg-white/5 border-l-4 border-accent rounded-r-xl p-6 mb-8">
              <p className="text-white/90 italic text-lg">
                "Ne supportant plus ce qui se passe autour de moi, j'ai décidé de créer cette plateforme
                d'entraide révolutionnaire. Il était temps que quelqu'un se lève pour les citoyens ordinaires !"
              </p>
            </blockquote>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-white/5 rounded-xl p-6 text-center">
                <div className="text-4xl mb-4">❤️</div>
                <h3 className="text-xl font-bold text-accent mb-2">Vision Humaine</h3>
                <p className="text-muted-foreground text-sm">
                  Une plateforme créée avec le cœur, pour répondre aux vrais besoins des Familles,
                  vous Créer un Vrai Pouvoir d'Achat.
                </p>
              </div>
              <div className="bg-white/5 rounded-xl p-6 text-center">
                <div className="text-4xl mb-4">🛡️</div>
                <h3 className="text-xl font-bold text-primary mb-2">Protection Totale</h3>
                <p className="text-muted-foreground text-sm">
                  Aucun frais caché, aucune commission. Votre seule Contribution de 21€ pour changer votre vie.
                </p>
              </div>
              <div className="bg-white/5 rounded-xl p-6 text-center">
                <div className="text-4xl mb-4">🌍</div>
                <h3 className="text-xl font-bold text-secondary mb-2">Impact Mondial</h3>
                <p className="text-muted-foreground text-sm">
                  Ensemble, nous pouvons vraiment changer le monde et éradiquer la pauvreté,
                  7 Ensemble qu'on vas le faire.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7 Ensemble Créons le Changement */}
      <section className="gradient-light py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-8">
              <span className="text-primary">7 Ensemble</span>
              <span className="text-red-500 mx-2">❤️</span>
              <span className="text-secondary">Créons le Changement</span>
            </h2>

            <div className="bg-white rounded-2xl shadow-xl p-8">
              <h3 className="text-xl font-bold text-accent mb-6 text-center">
                Je n'ai pas créé 7 Ensemble pour devenir riche.
              </h3>

              <div className="space-y-4 text-gray-700">
                <p>
                  Depuis des années, J'ai vu trop de vies se casser à cause d'un simple chiffre sur un compte.
                </p>
                <ul className="list-disc pl-6 space-y-1">
                  <li>Des Familles qui comptent tout.</li>
                  <li>Des Parents qui se privent.</li>
                  <li>Des Retraités qui ont tout donné et qui n'ont plus rien.</li>
                </ul>
                <p className="font-semibold text-primary mt-6">
                  Et malgré tout ça, une chose n'a jamais Changé :
                </p>
                <p className="text-lg font-bold">
                  Je n'ai jamais accepté que le monde soit fait pour écraser les plus fragiles.
                </p>
                <p className="mt-4">
                  Alors j'ai décidé de faire quelque chose. Pas un miracle, pas une invention folle,
                  juste l'idée la plus simple du monde :
                </p>
                <p className="text-2xl font-bold text-accent text-center py-4">
                  S'entraider. Ensemble. Vraiment.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Nos Objectifs */}
      <section className="gradient-dark py-16">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-accent text-center mb-12">
            Nos Objectifs Révolutionnaires
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {objectifs.map((obj, index) => (
              <div
                key={index}
                className={`bg-gradient-to-br ${obj.color} rounded-xl p-6 text-white shadow-lg`}
              >
                <div className="text-4xl mb-4">{obj.icon}</div>
                <h3 className="text-xl font-bold mb-2">{obj.title}</h3>
                <p className="text-white/90 text-sm">{obj.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Rejoindre */}
      <section className="gradient-hero py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl font-bold text-white mb-6">
              Rejoignez Notre Mission !
            </h2>
            <p className="text-white/80 mb-8">
              Ensemble, écrivons l'histoire de <span className="text-primary font-bold">7 Ensemble</span> :
              un mouvement qui avance, qui rassemble et qui transforme.
              Unissons nos forces pour redonner espoir, relever ceux qui n'y croient plus
              et faire briller ce que personne n'a encore osé construire.
              Changeons le monde… vraiment. Pas demain. Maintenant.
            </p>

            <Button
              onClick={() => setIsDialogOpen(true)}
              size="lg"
              className="bg-gradient-to-r from-secondary to-accent text-white font-bold text-xl px-12 py-8 glow-accent"
            >
              🌟 Je Rejoins la Mission Maintenant !
            </Button>
          </div>
        </div>
      </section>

      <InscriptionDialog open={isDialogOpen} onOpenChange={setIsDialogOpen} />
    </main>
  );
}
