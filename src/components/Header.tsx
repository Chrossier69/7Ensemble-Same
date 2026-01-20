"use client";

import Link from "next/link";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { InscriptionDialog } from "./InscriptionDialog";

export function Header() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        {/* Top bar */}
        <div className="bg-gradient-to-r from-primary/20 to-accent/20 py-1 text-center text-sm">
          <span className="text-muted-foreground">Avec tout mon amou</span>
          <span className="text-red-500">❤️</span>
        </div>

        {/* Main header */}
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2">
              <span className="text-2xl font-bold">
                <span className="text-primary">7</span>
                <span className="text-white"> Ensemble</span>
              </span>
            </Link>

            {/* Navigation */}
            <nav className="hidden md:flex items-center gap-6">
              <Link
                href="/#principe"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                Principe
              </Link>
              <Link
                href="/les-7-tours"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                Les 7 Tours
              </Link>
              <Link
                href="/mission"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                Mission
              </Link>
              <Link
                href="/#urgence"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                Urgence
              </Link>
            </nav>

            {/* CTA Button */}
            <Button
              onClick={() => setIsDialogOpen(true)}
              className="bg-gradient-to-r from-accent to-secondary hover:from-accent/90 hover:to-secondary/90 text-white font-semibold"
            >
              Rejoindre la révolution
            </Button>
          </div>
        </div>
      </header>

      <InscriptionDialog open={isDialogOpen} onOpenChange={setIsDialogOpen} />
    </>
  );
}
