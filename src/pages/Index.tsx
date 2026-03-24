import EventWizard from "@/components/EventWizard";
import { Clock } from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen bg-background relative overflow-hidden">
      {/* Arrière-plan décoratif */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute -bottom-28 -right-28 w-[32rem] h-[32rem] rounded-full bg-accent/10 blur-3xl" />
        <div className="absolute top-32 right-10 w-24 h-24 rounded-full bg-success/10 blur-2xl" />
      </div>

      {/* Header */}
      <header className="border-b border-border bg-card/70 backdrop-blur-sm sticky top-0 z-50">
        <nav className="container flex items-center justify-between py-4" aria-label="Navigation principale">
          <div className="flex items-center gap-3">
            <img
              src="/logo_event.png"
              alt="EventPlanner CI"
              className="w-10 h-10 rounded-2xl object-contain bg-card shadow-sm"
            />
            <h1 className="text-xl font-display font-bold text-foreground">
              EventPlanner <span className="text-primary">CI</span>
            </h1>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-success/10 text-success text-xs font-body font-semibold">
            <Clock className="w-3.5 h-3.5" />
            Devis en 15 min
          </div>
        </nav>
      </header>

      {/* Hero micro */}
      <section className="container pt-8 pb-4 text-center mt-24 relative">
        <div className="mx-auto max-w-3xl rounded-2xl border border-border bg-card/60 backdrop-blur px-5 py-8 shadow-card-hover">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground leading-tight">
            Organisez votre événement
            <br />
            <span className="text-primary">en toute sérénité</span>
          </h2>
          <p className="text-muted-foreground font-body mt-3 max-w-xl mx-auto text-sm md:text-base">
            Configurez chaque détail et recevez un devis personnalisé de nos meilleurs prestataires ivoiriens.
          </p>
        </div>
      </section>

      {/* Wizard */}
      <main className="container pb-16 pt-4 relative">
        <EventWizard />
      </main>

      {/* Footer */}
      <footer className="border-t border-border py-6">
        <p className="text-center text-xs text-muted-foreground font-body">
          © {new Date().getFullYear()} EventPlanner CI — Abidjan, Côte d'Ivoire
        </p>
      </footer>
    </div>
  );
};

export default Index;


