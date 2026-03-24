// import { useState, useEffect, useCallback, useRef } from "react";
// import ProgressBar from "./ProgressBar";
// import Step1BasicInfo from "./steps/Step1BasicInfo";
// import Step2Services from "./steps/Step2Services";
// import Step3Customization from "./steps/Step3Customization";
// import Step4Contact from "./steps/Step4Contact";
// import { DEFAULT_FORM, EVENT_TYPES, SERVICES, type FormData } from "@/data/eventData";
// import { ArrowLeft, ArrowRight, Send, Check, PartyPopper } from "lucide-react";
// import { toast } from "sonner";

// const STORAGE_KEY = "eventplanner-ci-form";
// const FORMSPREE_ENDPOINT = "https://formspree.io/f/xgolgwwe";

// const loadForm = (): FormData => {
//   try {
//     const saved = localStorage.getItem(STORAGE_KEY);
//     if (saved) return { ...DEFAULT_FORM, ...JSON.parse(saved) };
//   } catch {}
//   return { ...DEFAULT_FORM };
// };

// const EventWizard = () => {
//   const [step, setStep] = useState(1);
//   const [data, setData] = useState<FormData>(loadForm);
//   const [submitted, setSubmitted] = useState(false);
//   const [direction, setDirection] = useState<"forward" | "back">("forward");
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const topRef = useRef<HTMLDivElement | null>(null);

//   // Auto-save
//   useEffect(() => {
//     localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
//   }, [data]);

//   // Quand on change d'étape, remonte en haut du wizard.
//   useEffect(() => {
//     topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
//   }, [step]);

//   const onChange = useCallback((updates: Partial<FormData>) => {
//     setData((prev) => ({ ...prev, ...updates }));
//   }, []);

//   const canNext = (): boolean => {
//     switch (step) {
//       case 1: return !!(data.eventType && data.date && data.guests && data.location);
//       case 2: return data.services.length > 0;
//       case 3: return true;
//       case 4: return !!(data.fullName.trim() && data.phone.trim().length >= 10);
//       default: return false;
//     }
//   };

//   const goNext = () => {
//     if (step < 4) { setDirection("forward"); setStep(step + 1); }
//   };
//   const goBack = () => {
//     if (step > 1) { setDirection("back"); setStep(step - 1); }
//   };

//   const handleSubmit = () => {
//     if (!canNext() || isSubmitting) return;

//     const send = async () => {
//       setIsSubmitting(true);
//       try {
//         const eventLabel = EVENT_TYPES.find((e) => e.id === data.eventType)?.label ?? data.eventType;
//         const serviceLabels = SERVICES.filter((s) => data.services.includes(s.id as any))
//           .map((s) => `${s.icon} ${s.label}`)
//           .join(", ");

//         const formatDate = (iso: string) => {
//           if (!iso) return "";
//           try {
//             return new Date(iso).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });
//           } catch {
//             return iso;
//           }
//         };

//         const summary =
//           `Demande EventPlanner CI\n` +
//           `--------------------------------\n` +
//           `Nom: ${data.fullName}\n` +
//           `Téléphone WhatsApp: ${data.phone}\n` +
//           `\n` +
//           `Événement: ${eventLabel}\n` +
//           `Date: ${formatDate(data.date)}\n` +
//           `Invités: ${data.guests}\n` +
//           `Lieu: ${data.location || "-"}\n` +
//           `\n` +
//           `Services: ${serviceLabels || "-"}\n` +
//           `\n` +
//           `--- Détails traiteur/menus ---\n` +
//           `Menu option: ${data.menuOption || "-"}\n` +
//           `Entrées: ${data.entrees.join(", ") || "-"}\n` +
//           `Plats: ${data.plats.join(", ") || "-"}\n` +
//           `Desserts: ${data.desserts.join(", ") || "-"}\n` +
//           `Boissons: ${data.boissons.join(", ") || "-"}\n` +
//           `Préférences chef: ${data.chefPreferences || "-"}\n` +
//           `\n` +
//           `--- Détails voiture ---\n` +
//           `Nombre véhicules: ${data.vehicleCount}\n` +
//           `Types véhicules: ${data.vehicleTypes.join(", ") || "-"}\n` +
//           `Chauffeur inclus: ${data.chauffeur ? "Oui" : "Non"}\n` +
//           `Cortège: ${data.cortegeCount}\n` +
//           `\n` +
//           `--- Détails décoration ---\n` +
//           `Style: ${data.decoStyle || "-"}\n` +
//           `Couleurs: ${data.decoColors.join(", ") || "-"}\n` +
//           `Éléments: ${data.decoElements.join(", ") || "-"}\n` +
//           `\n` +
//           `--- Détails DJ ---\n` +
//           `Genre: ${data.musicGenre || "-"}\n` +
//           `Artistes: ${data.artists || "-"}\n` +
//           `Matériel: ${data.djEquipment.join(", ") || "-"}\n` +
//           `\n` +
//           `--- Détails photo ---\n` +
//           `Type: ${data.photoType || "-"}\n` +
//           `Durée: ${data.photoDuration || "-"}\n` +
//           `Options: ${data.photoOptions.join(", ") || "-"}\n` +
//           `\n` +
//           `--- Détails salle ---\n` +
//           `Zone: ${data.salleZone || "-"}\n` +
//           `Capacité: ${data.salleCapacity || "-"}\n` +
//           `Équipements: ${data.salleEquipments.join(", ") || "-"}\n` +
//           `\n` +
//           `Message complémentaire: ${data.message || "-"}\n` +
//           `Confirmation WhatsApp: ${data.whatsappConfirm ? "Oui" : "Non"}\n`;

//         const formData = new FormData();
//         // Champs principaux (faciles à mapper dans Formspree)
//         formData.append("name", data.fullName);
//         formData.append("phone", data.phone);
//         formData.append("message", summary);
//         formData.append("_subject", "Nouvelle demande - EventPlanner CI");

//         // Champs supplémentaires (si tu actives le tri/affichage dans Formspree)
//         formData.append("eventType", data.eventType);
//         formData.append("date", data.date);
//         formData.append("guests", String(data.guests));
//         formData.append("location", data.location);
//         formData.append("services", data.services.join(", "));

//         formData.append("menuOption", data.menuOption);
//         formData.append("entrees", data.entrees.join(", "));
//         formData.append("plats", data.plats.join(", "));
//         formData.append("desserts", data.desserts.join(", "));
//         formData.append("boissons", data.boissons.join(", "));
//         formData.append("chefPreferences", data.chefPreferences);

//         formData.append("vehicleCount", String(data.vehicleCount));
//         formData.append("vehicleTypes", data.vehicleTypes.join(", "));
//         formData.append("chauffeur", data.chauffeur ? "true" : "false");
//         formData.append("cortegeCount", String(data.cortegeCount));

//         formData.append("decoStyle", data.decoStyle);
//         formData.append("decoColors", data.decoColors.join(", "));
//         formData.append("decoElements", data.decoElements.join(", "));

//         formData.append("musicGenre", data.musicGenre);
//         formData.append("artists", data.artists);
//         formData.append("djEquipment", data.djEquipment.join(", "));

//         formData.append("photoType", data.photoType);
//         formData.append("photoDuration", data.photoDuration);
//         formData.append("photoOptions", data.photoOptions.join(", "));

//         formData.append("salleZone", data.salleZone);
//         formData.append("salleCapacity", data.salleCapacity);
//         formData.append("salleEquipments", data.salleEquipments.join(", "));

//         formData.append("whatsappConfirm", data.whatsappConfirm ? "true" : "false");

//         const res = await fetch(FORMSPREE_ENDPOINT, {
//           method: "POST",
//           body: formData,
//           headers: { Accept: "application/json" },
//         });

//         if (!res.ok) {
//           const text = await res.text().catch(() => "");
//           throw new Error(text || `Erreur Formspree: ${res.status}`);
//         }

//         localStorage.removeItem(STORAGE_KEY);
//         setSubmitted(true);
//         toast.success("Demande envoyée !");
//       } catch (e) {
//         console.error(e);
//         toast.error("Erreur lors de l'envoi. Réessaie.");
//       } finally {
//         setIsSubmitting(false);
//       }
//     };

//     void send();
//   };

//   if (submitted) {
//     return (
//       <div className="animate-scale-in w-full max-w-2xl mx-auto">
//         <div className="relative overflow-hidden rounded-2xl border border-border bg-card/60 backdrop-blur shadow-card-hover p-8 sm:p-10">
//           <div aria-hidden className="pointer-events-none absolute inset-0">
//             <div className="absolute -top-24 -left-24 w-72 h-72 rounded-full bg-success/15 blur-3xl" />
//             <div className="absolute -bottom-24 -right-24 w-72 h-72 rounded-full bg-accent/15 blur-3xl" />
//           </div>

//           <div className="relative flex flex-col items-center justify-center py-6 text-center">
//             <div className="w-20 h-20 rounded-full bg-success/10 flex items-center justify-center mb-6">
//               <PartyPopper className="w-10 h-10 text-success" />
//             </div>
//             <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground mb-3">
//               Demande envoyée avec succès !
//             </h2>
//             <p className="text-muted-foreground font-body max-w-md mb-2">
//               Notre équipe prépare votre devis personnalisé.
//             </p>
//             <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-success/10 text-success text-sm font-body font-semibold mt-4">
//               <Check className="w-4 h-4" />
//               Réponse garantie sous 15 minutes via WhatsApp
//             </div>
//             <button
//               onClick={() => {
//                 setSubmitted(false);
//                 setData({ ...DEFAULT_FORM });
//                 setStep(1);
//               }}
//               className="mt-8 px-6 py-3 rounded-lg border border-border text-sm font-body font-semibold text-foreground hover:bg-secondary transition-colors"
//             >
//               Nouvelle demande
//             </button>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="w-full max-w-2xl mx-auto">
//       <div className="relative overflow-hidden rounded-2xl border border-border bg-card/60 backdrop-blur shadow-card-hover p-6 sm:p-8">
//         <div aria-hidden className="pointer-events-none absolute inset-0">
//           <div className="absolute -top-24 -left-24 w-72 h-72 rounded-full bg-primary/15 blur-3xl" />
//           <div className="absolute -bottom-24 -right-24 w-72 h-72 rounded-full bg-accent/15 blur-3xl" />
//         </div>

//         <div ref={topRef} />

//         <div className="relative">
//           <ProgressBar currentStep={step} />

//           <div
//             key={step}
//             className={direction === "forward" ? "animate-slide-in-right" : "animate-slide-in-left"}
//           >
//             {step === 1 && <Step1BasicInfo data={data} onChange={onChange} />}
//             {step === 2 && <Step2Services data={data} onChange={onChange} />}
//             {step === 3 && <Step3Customization data={data} onChange={onChange} />}
//             {step === 4 && <Step4Contact data={data} onChange={onChange} />}
//           </div>

//           {/* Navigation */}
//           <div className="flex items-center justify-between mt-8 pt-6 border-t border-border">
//             <button
//               onClick={goBack}
//               disabled={step === 1}
//               className={`flex items-center gap-2 px-5 py-3 rounded-lg text-sm font-body font-semibold transition-all ${
//                 step === 1 ? "opacity-0 pointer-events-none" : "text-foreground hover:bg-secondary"
//               }`}
//             >
//               <ArrowLeft className="w-4 h-4" /> Retour
//             </button>

//             {step < 4 ? (
//               <button
//                 onClick={goNext}
//                 disabled={!canNext() || isSubmitting}
//                 className={`flex items-center gap-2 px-6 py-3 rounded-lg text-sm font-body font-semibold transition-all ${
//                   canNext()
//                     ? "bg-primary text-primary-foreground hover:opacity-90 shadow-sm"
//                     : "bg-muted text-muted-foreground cursor-not-allowed"
//                 }`}
//               >
//                 Suivant <ArrowRight className="w-4 h-4" />
//               </button>
//             ) : (
//               <button
//                 onClick={handleSubmit}
//                 disabled={!canNext() || isSubmitting}
//                 className={`flex items-center gap-2 px-6 py-3 rounded-lg text-sm font-body font-semibold transition-all ${
//                   canNext()
//                     ? "bg-accent text-accent-foreground hover:opacity-90 shadow-gold"
//                     : "bg-muted text-muted-foreground cursor-not-allowed"
//                 }`}
//               >
//                 <Send className="w-4 h-4" /> {isSubmitting ? "Envoi..." : "Envoyer ma demande"}
//               </button>
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default EventWizard;


import { useState, useEffect, useCallback, useRef } from "react";
import ProgressBar from "./ProgressBar";
import Step1BasicInfo from "./steps/Step1BasicInfo";
import Step2Services from "./steps/Step2Services";
import Step3Customization from "./steps/Step3Customization";
import Step4Contact from "./steps/Step4Contact";
import { DEFAULT_FORM, EVENT_TYPES, SERVICES, type FormData } from "@/data/eventData";
import { ArrowLeft, ArrowRight, Send, Check, PartyPopper } from "lucide-react";
import { toast } from "sonner";
import { motion, AnimatePresence } from "framer-motion";

const STORAGE_KEY = "eventplanner-ci-form";
const FORMSPREE_ENDPOINT = "https://formspree.io/f/xgolgwwe";

const loadForm = (): FormData => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) return { ...DEFAULT_FORM, ...JSON.parse(saved) };
  } catch {}
  return { ...DEFAULT_FORM };
};

const EventWizard = () => {
  const [step, setStep] = useState(1);
  const [data, setData] = useState<FormData>(loadForm);
  const [submitted, setSubmitted] = useState(false);
  const [direction, setDirection] = useState<"forward" | "back">("forward");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const topRef = useRef<HTMLDivElement | null>(null);

  // Auto-save
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }, [data]);

  // Quand on change d'étape, remonte en haut du wizard.
  useEffect(() => {
    topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [step]);

  const onChange = useCallback((updates: Partial<FormData>) => {
    setData((prev) => ({ ...prev, ...updates }));
  }, []);

  const canNext = (): boolean => {
    switch (step) {
      case 1: return !!(data.eventType && data.date && data.guests && data.location);
      case 2: return data.services.length > 0;
      case 3: return true;
      case 4: return !!(data.fullName.trim() && data.phone.trim().length >= 10);
      default: return false;
    }
  };

  const goNext = () => {
    if (step < 4) { setDirection("forward"); setStep(step + 1); }
  };
  const goBack = () => {
    if (step > 1) { setDirection("back"); setStep(step - 1); }
  };

  const handleSubmit = () => {
    if (!canNext() || isSubmitting) return;

    const send = async () => {
      setIsSubmitting(true);
      try {
        const eventLabel = EVENT_TYPES.find((e) => e.id === data.eventType)?.label ?? data.eventType;
        const serviceLabels = SERVICES.filter((s) => data.services.includes(s.id as any))
          .map((s) => `${s.icon} ${s.label}`)
          .join(", ");

        const formatDate = (iso: string) => {
          if (!iso) return "";
          try {
            return new Date(iso).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });
          } catch {
            return iso;
          }
        };

        const summary =
          `Demande EventPlanner CI\n` +
          `--------------------------------\n` +
          `Nom: ${data.fullName}\n` +
          `Téléphone WhatsApp: ${data.phone}\n` +
          `\n` +
          `Événement: ${eventLabel}\n` +
          `Date: ${formatDate(data.date)}\n` +
          `Invités: ${data.guests}\n` +
          `Lieu: ${data.location || "-"}\n` +
          `\n` +
          `Services: ${serviceLabels || "-"}\n` +
          `\n` +
          `--- Détails traiteur/menus ---\n` +
          `Menu option: ${data.menuOption || "-"}\n` +
          `Entrées: ${data.entrees.join(", ") || "-"}\n` +
          `Plats: ${data.plats.join(", ") || "-"}\n` +
          `Desserts: ${data.desserts.join(", ") || "-"}\n` +
          `Boissons: ${data.boissons.join(", ") || "-"}\n` +
          `Préférences chef: ${data.chefPreferences || "-"}\n` +
          `\n` +
          `--- Détails voiture ---\n` +
          `Nombre véhicules: ${data.vehicleCount}\n` +
          `Types véhicules: ${data.vehicleTypes.join(", ") || "-"}\n` +
          `Chauffeur inclus: ${data.chauffeur ? "Oui" : "Non"}\n` +
          `Cortège: ${data.cortegeCount}\n` +
          `\n` +
          `--- Détails décoration ---\n` +
          `Style: ${data.decoStyle || "-"}\n` +
          `Couleurs: ${data.decoColors.join(", ") || "-"}\n` +
          `Éléments: ${data.decoElements.join(", ") || "-"}\n` +
          `\n` +
          `--- Détails DJ ---\n` +
          `Genre: ${data.musicGenre || "-"}\n` +
          `Artistes: ${data.artists || "-"}\n` +
          `Matériel: ${data.djEquipment.join(", ") || "-"}\n` +
          `\n` +
          `--- Détails photo ---\n` +
          `Type: ${data.photoType || "-"}\n` +
          `Durée: ${data.photoDuration || "-"}\n` +
          `Options: ${data.photoOptions.join(", ") || "-"}\n` +
          `\n` +
          `--- Détails salle ---\n` +
          `Zone: ${data.salleZone || "-"}\n` +
          `Capacité: ${data.salleCapacity || "-"}\n` +
          `Équipements: ${data.salleEquipments.join(", ") || "-"}\n` +
          `\n` +
          `Message complémentaire: ${data.message || "-"}\n` +
          `Confirmation WhatsApp: ${data.whatsappConfirm ? "Oui" : "Non"}\n`;

        const formData = new FormData();
        formData.append("name", data.fullName);
        formData.append("phone", data.phone);
        formData.append("message", summary);
        formData.append("_subject", "Nouvelle demande - EventPlanner CI");
        formData.append("eventType", data.eventType);
        formData.append("date", data.date);
        formData.append("guests", String(data.guests));
        formData.append("location", data.location);
        formData.append("services", data.services.join(", "));
        formData.append("menuOption", data.menuOption);
        formData.append("entrees", data.entrees.join(", "));
        formData.append("plats", data.plats.join(", "));
        formData.append("desserts", data.desserts.join(", "));
        formData.append("boissons", data.boissons.join(", "));
        formData.append("chefPreferences", data.chefPreferences);
        formData.append("vehicleCount", String(data.vehicleCount));
        formData.append("vehicleTypes", data.vehicleTypes.join(", "));
        formData.append("chauffeur", data.chauffeur ? "true" : "false");
        formData.append("cortegeCount", String(data.cortegeCount));
        formData.append("decoStyle", data.decoStyle);
        formData.append("decoColors", data.decoColors.join(", "));
        formData.append("decoElements", data.decoElements.join(", "));
        formData.append("musicGenre", data.musicGenre);
        formData.append("artists", data.artists);
        formData.append("djEquipment", data.djEquipment.join(", "));
        formData.append("photoType", data.photoType);
        formData.append("photoDuration", data.photoDuration);
        formData.append("photoOptions", data.photoOptions.join(", "));
        formData.append("salleZone", data.salleZone);
        formData.append("salleCapacity", data.salleCapacity);
        formData.append("salleEquipments", data.salleEquipments.join(", "));
        formData.append("whatsappConfirm", data.whatsappConfirm ? "true" : "false");

        const res = await fetch(FORMSPREE_ENDPOINT, {
          method: "POST",
          body: formData,
          headers: { Accept: "application/json" },
        });

        if (!res.ok) {
          const text = await res.text().catch(() => "");
          throw new Error(text || `Erreur Formspree: ${res.status}`);
        }

        localStorage.removeItem(STORAGE_KEY);
        setSubmitted(true);
        toast.success("Demande envoyée !");
      } catch (e) {
        console.error(e);
        toast.error("Erreur lors de l'envoi. Réessaie.");
      } finally {
        setIsSubmitting(false);
      }
    };

    void send();
  };

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-xl mx-auto"
      >
        <div className="relative bg-white rounded-xl border border-gray-100 shadow-lg p-6 sm:p-8">
          <div className="relative flex flex-col items-center justify-center py-4 text-center">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-5"
            >
              <PartyPopper className="w-8 h-8 text-primary" />
            </motion.div>
            <h2 className="text-xl md:text-2xl font-light text-gray-900 mb-2">
              Demande envoyée
            </h2>
            <p className="text-gray-500 text-sm max-w-md mb-2">
              Notre équipe prépare votre devis personnalisé.
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gray-50 text-gray-700 text-xs font-medium mt-3">
              <Check className="w-3.5 h-3.5 text-primary" />
              Réponse sous 15 minutes via WhatsApp
            </div>
            <button
              onClick={() => {
                setSubmitted(false);
                setData({ ...DEFAULT_FORM });
                setStep(1);
              }}
              className="mt-6 px-5 py-2 rounded-lg border border-gray-200 text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
            >
              Nouvelle demande
            </button>
          </div>
        </div>
      </motion.div>
    );
  }

  const stepTitles = ["Infos", "Services", "Détails", "Contact"];

  return (
    <div className="w-full max-w-2xl mx-auto px-4">
      <div className="relative bg-white rounded-xl border border-gray-100 shadow-lg p-5 sm:p-6">
        <div ref={topRef} />

        <div className="relative">
          {/* Header avec étapes */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-4">
              {stepTitles.map((title, index) => (
                <div key={index} className="flex-1 text-center">
                  <div className="relative">
                    <div className={`w-7 h-7 mx-auto rounded-full flex items-center justify-center text-xs font-medium transition-all ${
                      step > index + 1
                        ? "bg-primary text-white"
                        : step === index + 1
                        ? "bg-primary text-white shadow-md"
                        : "bg-gray-100 text-gray-400"
                    }`}>
                      {step > index + 1 ? <Check className="w-3.5 h-3.5" /> : index + 1}
                    </div>
                    <p className={`text-[11px] mt-1.5 font-medium ${
                      step === index + 1 ? "text-primary" : "text-gray-400"
                    }`}>
                      {title}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            <ProgressBar currentStep={step} />
          </div>

          {/* Contenu des étapes avec animation */}
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ x: direction === "forward" ? 20 : -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: direction === "forward" ? -20 : 20, opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              {step === 1 && <Step1BasicInfo data={data} onChange={onChange} />}
              {step === 2 && <Step2Services data={data} onChange={onChange} />}
              {step === 3 && <Step3Customization data={data} onChange={onChange} />}
              {step === 4 && <Step4Contact data={data} onChange={onChange} />}
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex items-center justify-between mt-6 pt-5 border-t border-gray-100">
            <button
              onClick={goBack}
              disabled={step === 1}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                step === 1
                  ? "opacity-0 pointer-events-none"
                  : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
              }`}
            >
              <ArrowLeft className="w-4 h-4" /> Retour
            </button>

            {step < 4 ? (
              <button
                onClick={goNext}
                disabled={!canNext()}
                className={`flex items-center gap-1.5 px-5 py-2 rounded-lg text-sm font-medium transition-all ${
                  canNext()
                    ? "bg-primary text-white hover:bg-primary/90 shadow-sm"
                    : "bg-gray-100 text-gray-400 cursor-not-allowed"
                }`}
              >
                Suivant <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                disabled={!canNext() || isSubmitting}
                className={`flex items-center gap-1.5 px-5 py-2 rounded-lg text-sm font-medium transition-all ${
                  canNext() && !isSubmitting
                    ? "bg-gray-900 text-white hover:bg-gray-800 shadow-sm"
                    : "bg-gray-100 text-gray-400 cursor-not-allowed"
                }`}
              >
                <Send className="w-4 h-4" /> 
                {isSubmitting ? "Envoi..." : "Envoyer"}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventWizard;