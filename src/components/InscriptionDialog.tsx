"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";

interface InscriptionDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  defaultOption?: "3" | "7";
}

const countries = [
  "France",
  "Suisse",
  "Belgique",
  "Luxembourg",
  "Allemagne",
  "Italie",
  "Espagne",
  "Portugal",
  "Pays-Bas",
  "Autriche",
  "Autre",
];

const paymentMethods = [
  "Carte bancaire",
  "Virement bancaire",
  "PayPal",
  "Twint",
];

export function InscriptionDialog({ open, onOpenChange, defaultOption }: InscriptionDialogProps) {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    country: "",
    paymentMethod: "",
    option: defaultOption || "7",
    acceptTerms: false,
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.acceptTerms) return;

    setIsSubmitting(true);

    // Simuler l'envoi (à remplacer par vraie API)
    await new Promise(resolve => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setIsSuccess(true);
  };

  const resetForm = () => {
    setFormData({
      fullName: "",
      email: "",
      country: "",
      paymentMethod: "",
      option: defaultOption || "7",
      acceptTerms: false,
    });
    setIsSuccess(false);
  };

  const handleClose = (open: boolean) => {
    if (!open) resetForm();
    onOpenChange(open);
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-md bg-gradient-to-b from-[hsl(260,50%,20%)] to-[hsl(280,60%,25%)] border-primary/30">
        <DialogHeader>
          <DialogTitle className="text-center text-2xl font-bold">
            <span className="text-yellow-400">✨</span>
            <span className="text-primary ml-2">Rejoindre 7 Ensemble</span>
            <span className="text-yellow-400 ml-2">✨</span>
          </DialogTitle>
        </DialogHeader>

        {isSuccess ? (
          <div className="text-center py-8">
            <div className="text-6xl mb-4">🎉</div>
            <h3 className="text-xl font-bold text-primary mb-2">
              Bravo, votre aventure commence ici !
            </h3>
            <p className="text-muted-foreground mb-4">
              Vous allez recevoir un email avec les prochaines étapes.
            </p>
            <div className="text-4xl">💕</div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Nom complet */}
            <div className="space-y-2">
              <Label htmlFor="fullName" className="text-primary font-semibold">
                Nom complet :
              </Label>
              <Input
                id="fullName"
                placeholder="Votre nom et prénom"
                value={formData.fullName}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                required
                className="bg-white/10 border-white/20 placeholder:text-white/40"
              />
            </div>

            {/* Email */}
            <div className="space-y-2">
              <Label htmlFor="email" className="text-primary font-semibold">
                Email :
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="votre@email.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
                className="bg-white/10 border-white/20 placeholder:text-white/40"
              />
            </div>

            {/* Pays */}
            <div className="space-y-2">
              <Label className="text-primary font-semibold">Pays :</Label>
              <Select
                value={formData.country}
                onValueChange={(value) => setFormData({ ...formData, country: value })}
              >
                <SelectTrigger className="bg-white/10 border-white/20">
                  <SelectValue placeholder="Choisir votre pays" />
                </SelectTrigger>
                <SelectContent>
                  {countries.map((country) => (
                    <SelectItem key={country} value={country}>
                      {country}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Mode de paiement */}
            <div className="space-y-2">
              <Label className="text-primary font-semibold">
                Mode de paiement préféré :
              </Label>
              <Select
                value={formData.paymentMethod}
                onValueChange={(value) => setFormData({ ...formData, paymentMethod: value })}
              >
                <SelectTrigger className="bg-white/10 border-white/20">
                  <SelectValue placeholder="Choisir votre méthode" />
                </SelectTrigger>
                <SelectContent>
                  {paymentMethods.map((method) => (
                    <SelectItem key={method} value={method}>
                      {method}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Checkbox acceptation */}
            <div className="flex items-start gap-2">
              <Checkbox
                id="terms"
                checked={formData.acceptTerms}
                onCheckedChange={(checked) =>
                  setFormData({ ...formData, acceptTerms: checked as boolean })
                }
                className="mt-1"
              />
              <Label htmlFor="terms" className="text-sm text-muted-foreground leading-tight">
                J'accepte le système d'entraide 7 Ensemble (option 3 ou 7 personnes)
                et comprends le principe de solidarité mutuelle.
              </Label>
            </div>

            {/* Options */}
            <div className="text-center pt-2">
              <p className="text-yellow-400 font-semibold mb-3">
                ✨ Rejoindre 7 Ensemble ✨
              </p>
              <RadioGroup
                value={formData.option}
                onValueChange={(value: "3" | "7") => setFormData({ ...formData, option: value })}
                className="flex flex-col items-center gap-2"
              >
                <div className="flex items-center gap-2">
                  <RadioGroupItem value="3" id="option3" />
                  <Label htmlFor="option3" className="text-accent cursor-pointer">
                    Option 3 personnes vers 7'789€
                  </Label>
                </div>
                <div className="flex items-center gap-2">
                  <RadioGroupItem value="7" id="option7" />
                  <Label htmlFor="option7" className="text-primary cursor-pointer">
                    Option 7 personnes vers 1'575'747€
                  </Label>
                </div>
              </RadioGroup>
            </div>

            {/* Submit button */}
            <Button
              type="submit"
              disabled={!formData.acceptTerms || isSubmitting}
              className="w-full bg-gradient-to-r from-secondary to-accent hover:from-secondary/90 hover:to-accent/90 text-white font-bold text-lg py-6"
            >
              {isSubmitting ? (
                "Création en cours..."
              ) : (
                <>🚀 Créer Ma Constellation !</>
              )}
            </Button>

            <p className="text-center text-sm text-muted-foreground">
              Bravo, votre aventure commence ici <span className="text-red-500">💕</span>
            </p>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
