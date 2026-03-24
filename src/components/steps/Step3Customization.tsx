// import type { FormData } from "@/data/eventData";
// import {
//   ENTREES, PLATS, DESSERTS, BOISSONS,
//   VEHICLE_TYPES, DECO_STYLES, DECO_COLORS, DECO_ELEMENTS,
//   MUSIC_GENRES, DJ_EQUIPMENT, PHOTO_TYPES, PHOTO_DURATIONS, PHOTO_OPTIONS,
//   SALLE_ZONES, SALLE_CAPACITIES, SALLE_EQUIPMENTS,
// } from "@/data/eventData";
// import ChipSelect from "@/components/ChipSelect";
// import { Minus, Plus } from "lucide-react";

// interface Step3Props {
//   data: FormData;
//   onChange: (updates: Partial<FormData>) => void;
// }

// const toggleArr = (arr: string[], item: string) =>
//   arr.includes(item) ? arr.filter((x) => x !== item) : [...arr, item];

// const SectionTitle = ({ emoji, title }: { emoji: string; title: string }) => (
//   <div className="flex items-center gap-2 mb-4 pb-2 border-b border-border">
//     <span className="text-xl">{emoji}</span>
//     <h3 className="text-lg font-display font-bold text-foreground">{title}</h3>
//   </div>
// );

// const Stepper = ({ value, onChange, min = 1, max = 20 }: { value: number; onChange: (v: number) => void; min?: number; max?: number }) => (
//   <div className="flex items-center gap-3">
//     <button type="button" onClick={() => onChange(Math.max(min, value - 1))} className="w-10 h-10 rounded-full border border-border bg-card flex items-center justify-center hover:bg-secondary transition-colors">
//       <Minus className="w-4 h-4" />
//     </button>
//     <span className="text-xl font-body font-bold text-foreground w-8 text-center">{value}</span>
//     <button type="button" onClick={() => onChange(Math.min(max, value + 1))} className="w-10 h-10 rounded-full border border-border bg-card flex items-center justify-center hover:bg-secondary transition-colors">
//       <Plus className="w-4 h-4" />
//     </button>
//   </div>
// );

// const Step3Customization = ({ data, onChange }: Step3Props) => {
//   const has = (s: string) => data.services.includes(s as any);

//   if (data.services.length === 0) {
//     return (
//       <div className="animate-fade-in-up text-center py-12">
//         <p className="text-muted-foreground font-body">
//           Retournez à l'étape précédente pour sélectionner au moins un service.
//         </p>
//       </div>
//     );
//   }

//   return (
//     <div className="animate-slide-in-right space-y-10">
//       <div className="text-center mb-4">
//         <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground">
//           Personnalisons vos choix
//         </h2>
//         <p className="text-muted-foreground font-body mt-2">
//           Excellent choix ! Configurons chaque service en détail.
//         </p>
//       </div>

//       {/* TRAITEUR */}
//       {has("traiteur") && (
//         <section className="animate-fade-in-up bg-card rounded-xl p-5 md:p-6 shadow-card">
//           <SectionTitle emoji="🍽️" title="Traiteur" />
//           <div className="flex gap-3 mb-5">
//             {(["compose", "chef"] as const).map((opt) => (
//               <button
//                 key={opt}
//                 type="button"
//                 onClick={() => onChange({ menuOption: data.menuOption === opt ? "" : opt })}
//                 className={`flex-1 py-3 px-4 rounded-lg border-2 text-sm font-body font-semibold transition-all ${
//                   data.menuOption === opt
//                     ? "border-accent bg-accent/10 text-foreground"
//                     : "border-border text-muted-foreground hover:border-primary/30"
//                 }`}
//               >
//                 {opt === "compose" ? "🍴 Je compose mon menu" : "👨‍🍳 Je fais confiance au chef"}
//               </button>
//             ))}
//           </div>

//           {data.menuOption === "compose" && (
//             <div className="space-y-5 animate-fade-in-up">
//               <div>
//                 <label className="block text-sm font-body font-semibold mb-2 text-foreground">Entrées</label>
//                 <ChipSelect items={ENTREES} selected={data.entrees} onToggle={(i) => onChange({ entrees: toggleArr(data.entrees, i) })} />
//               </div>
//               <div>
//                 <label className="block text-sm font-body font-semibold mb-2 text-foreground">Plats principaux</label>
//                 <ChipSelect items={PLATS} selected={data.plats} onToggle={(i) => onChange({ plats: toggleArr(data.plats, i) })} />
//               </div>
//               <div>
//                 <label className="block text-sm font-body font-semibold mb-2 text-foreground">Desserts</label>
//                 <ChipSelect items={DESSERTS} selected={data.desserts} onToggle={(i) => onChange({ desserts: toggleArr(data.desserts, i) })} />
//               </div>
//               <div>
//                 <label className="block text-sm font-body font-semibold mb-2 text-foreground">Boissons</label>
//                 <ChipSelect items={BOISSONS} selected={data.boissons} onToggle={(i) => onChange({ boissons: toggleArr(data.boissons, i) })} />
//               </div>
//             </div>
//           )}

//           {data.menuOption === "chef" && (
//             <div className="animate-fade-in-up">
//               <label className="block text-sm font-body font-semibold mb-2 text-foreground">Préférences / Allergies</label>
//               <textarea
//                 value={data.chefPreferences}
//                 onChange={(e) => onChange({ chefPreferences: e.target.value })}
//                 placeholder="Indiquez vos préférences alimentaires ou allergies..."
//                 className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground font-body placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none h-24"
//               />
//             </div>
//           )}
//         </section>
//       )}

//       {/* VOITURE */}
//       {has("voiture") && (
//         <section className="animate-fade-in-up bg-card rounded-xl p-5 md:p-6 shadow-card">
//           <SectionTitle emoji="🚗" title="Voitures de prestige" />
//           <div className="space-y-5">
//             <div>
//               <label className="block text-sm font-body font-semibold mb-2 text-foreground">Nombre de véhicules</label>
//               <Stepper value={data.vehicleCount} onChange={(v) => onChange({ vehicleCount: v })} />
//             </div>
//             <div>
//               <label className="block text-sm font-body font-semibold mb-2 text-foreground">Types de véhicules</label>
//               <ChipSelect items={VEHICLE_TYPES} selected={data.vehicleTypes} onToggle={(i) => onChange({ vehicleTypes: toggleArr(data.vehicleTypes, i) })} />
//             </div>
//             <div className="flex items-center gap-3">
//               <label className="text-sm font-body font-semibold text-foreground">Chauffeur inclus ?</label>
//               <button
//                 type="button"
//                 onClick={() => onChange({ chauffeur: !data.chauffeur })}
//                 className={`w-12 h-7 rounded-full transition-all duration-200 relative ${data.chauffeur ? "bg-primary" : "bg-border"}`}
//               >
//                 <span
//                   className={`absolute top-0.5 w-6 h-6 rounded-full bg-card shadow transition-all duration-200 ${
//                     data.chauffeur ? "left-6" : "left-0"
//                   }`}
//                 />
//               </button>
//             </div>
//             <div>
//               <label className="block text-sm font-body font-semibold mb-2 text-foreground">Cortège (nombre de véhicules)</label>
//               <Stepper value={data.cortegeCount} onChange={(v) => onChange({ cortegeCount: v })} />
//             </div>
//           </div>
//         </section>
//       )}

//       {/* DECORATION */}
//       {has("decoration") && (
//         <section className="animate-fade-in-up bg-card rounded-xl p-5 md:p-6 shadow-card">
//           <SectionTitle emoji="✨" title="Décoration" />
//           <div className="space-y-5">
//             <div>
//               <label className="block text-sm font-body font-semibold mb-2 text-foreground">Style souhaité</label>
//               <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
//                 {DECO_STYLES.map((style) => (
//                   <button
//                     key={style}
//                     type="button"
//                     onClick={() => onChange({ decoStyle: data.decoStyle === style ? "" : style })}
//                     className={`py-2.5 px-3 rounded-lg border text-sm font-body font-medium transition-all ${
//                       data.decoStyle === style
//                         ? "border-accent bg-accent/10 text-foreground"
//                         : "border-border text-muted-foreground hover:border-primary/30"
//                     }`}
//                   >
//                     {style}
//                   </button>
//                 ))}
//               </div>
//             </div>
//             <div>
//               <label className="block text-sm font-body font-semibold mb-2 text-foreground">Couleurs dominantes</label>
//               <div className="flex flex-wrap gap-2">
//                 {DECO_COLORS.map((c) => {
//                   const isActive = data.decoColors.includes(c.id);
//                   return (
//                     <button
//                       key={c.id}
//                       type="button"
//                       onClick={() => onChange({ decoColors: toggleArr(data.decoColors, c.id) })}
//                       className={`flex items-center gap-2 px-3 py-2 rounded-full border text-sm font-body font-medium transition-all ${
//                         isActive ? "border-accent bg-accent/10" : "border-border hover:border-primary/30"
//                       }`}
//                     >
//                       <span className="w-4 h-4 rounded-full border border-border" style={{ backgroundColor: c.color }} />
//                       {c.label}
//                     </button>
//                   );
//                 })}
//               </div>
//             </div>
//             <div>
//               <label className="block text-sm font-body font-semibold mb-2 text-foreground">Éléments souhaités</label>
//               <ChipSelect items={DECO_ELEMENTS} selected={data.decoElements} onToggle={(i) => onChange({ decoElements: toggleArr(data.decoElements, i) })} />
//             </div>
//           </div>
//         </section>
//       )}

//       {/* DJ */}
//       {has("dj") && (
//         <section className="animate-fade-in-up bg-card rounded-xl p-5 md:p-6 shadow-card">
//           <SectionTitle emoji="🎵" title="DJ / Animation" />
//           <div className="space-y-5">
//             <div>
//               <label className="block text-sm font-body font-semibold mb-2 text-foreground">Genre musical principal</label>
//               <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
//                 {MUSIC_GENRES.map((g) => (
//                   <button
//                     key={g}
//                     type="button"
//                     onClick={() => onChange({ musicGenre: data.musicGenre === g ? "" : g })}
//                     className={`py-2.5 px-3 rounded-lg border text-sm font-body font-medium transition-all ${
//                       data.musicGenre === g
//                         ? "border-accent bg-accent/10 text-foreground"
//                         : "border-border text-muted-foreground hover:border-primary/30"
//                     }`}
//                   >
//                     {g}
//                   </button>
//                 ))}
//               </div>
//             </div>
//             <div>
//               <label className="block text-sm font-body font-semibold mb-2 text-foreground">Artistes spécifiques (optionnel)</label>
//               <input
//                 type="text"
//                 value={data.artists}
//                 onChange={(e) => onChange({ artists: e.target.value })}
//                 placeholder="Ex: Magic System, Serge Beynaud..."
//                 className="w-full px-4 py-3 rounded-lg border border-input bg-background text-foreground font-body placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
//               />
//             </div>
//             <div>
//               <label className="block text-sm font-body font-semibold mb-2 text-foreground">Matériel supplémentaire</label>
//               <ChipSelect items={DJ_EQUIPMENT} selected={data.djEquipment} onToggle={(i) => onChange({ djEquipment: toggleArr(data.djEquipment, i) })} />
//             </div>
//           </div>
//         </section>
//       )}

//       {/* PHOTO */}
//       {has("photo") && (
//         <section className="animate-fade-in-up bg-card rounded-xl p-5 md:p-6 shadow-card">
//           <SectionTitle emoji="📸" title="Photographe / Vidéaste" />
//           <div className="space-y-5">
//             <div>
//               <label className="block text-sm font-body font-semibold mb-2 text-foreground">Type de prestation</label>
//               <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
//                 {PHOTO_TYPES.map((t) => (
//                   <button
//                     key={t}
//                     type="button"
//                     onClick={() => onChange({ photoType: data.photoType === t ? "" : t })}
//                     className={`py-2.5 px-3 rounded-lg border text-sm font-body font-medium transition-all ${
//                       data.photoType === t
//                         ? "border-accent bg-accent/10 text-foreground"
//                         : "border-border text-muted-foreground hover:border-primary/30"
//                     }`}
//                   >
//                     {t}
//                   </button>
//                 ))}
//               </div>
//             </div>
//             <div>
//               <label className="block text-sm font-body font-semibold mb-2 text-foreground">Durée</label>
//               <div className="grid grid-cols-2 gap-2">
//                 {PHOTO_DURATIONS.map((d) => (
//                   <button
//                     key={d}
//                     type="button"
//                     onClick={() => onChange({ photoDuration: data.photoDuration === d ? "" : d })}
//                     className={`py-2.5 px-3 rounded-lg border text-sm font-body font-medium transition-all ${
//                       data.photoDuration === d
//                         ? "border-accent bg-accent/10 text-foreground"
//                         : "border-border text-muted-foreground hover:border-primary/30"
//                     }`}
//                   >
//                     {d}
//                   </button>
//                 ))}
//               </div>
//             </div>
//             <div>
//               <label className="block text-sm font-body font-semibold mb-2 text-foreground">Options</label>
//               <ChipSelect items={PHOTO_OPTIONS} selected={data.photoOptions} onToggle={(i) => onChange({ photoOptions: toggleArr(data.photoOptions, i) })} />
//             </div>
//           </div>
//         </section>
//       )}

//       {/* SALLE */}
//       {has("salle") && (
//         <section className="animate-fade-in-up bg-card rounded-xl p-5 md:p-6 shadow-card">
//           <SectionTitle emoji="🏛️" title="Salle de réception" />
//           <div className="space-y-5">
//             <div>
//               <label className="block text-sm font-body font-semibold mb-2 text-foreground">Zone géographique</label>
//               <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
//                 {SALLE_ZONES.map((z) => (
//                   <button
//                     key={z}
//                     type="button"
//                     onClick={() => onChange({ salleZone: data.salleZone === z ? "" : z })}
//                     className={`py-2.5 px-3 rounded-lg border text-sm font-body font-medium transition-all ${
//                       data.salleZone === z
//                         ? "border-accent bg-accent/10 text-foreground"
//                         : "border-border text-muted-foreground hover:border-primary/30"
//                     }`}
//                   >
//                     {z}
//                   </button>
//                 ))}
//               </div>
//             </div>
//             <div>
//               <label className="block text-sm font-body font-semibold mb-2 text-foreground">Capacité approximative</label>
//               <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
//                 {SALLE_CAPACITIES.map((c) => (
//                   <button
//                     key={c}
//                     type="button"
//                     onClick={() => onChange({ salleCapacity: data.salleCapacity === c ? "" : c })}
//                     className={`py-2.5 px-3 rounded-lg border text-sm font-body font-medium transition-all ${
//                       data.salleCapacity === c
//                         ? "border-accent bg-accent/10 text-foreground"
//                         : "border-border text-muted-foreground hover:border-primary/30"
//                     }`}
//                   >
//                     {c}
//                   </button>
//                 ))}
//               </div>
//             </div>
//             <div>
//               <label className="block text-sm font-body font-semibold mb-2 text-foreground">Équipements souhaités</label>
//               <ChipSelect items={SALLE_EQUIPMENTS} selected={data.salleEquipments} onToggle={(i) => onChange({ salleEquipments: toggleArr(data.salleEquipments, i) })} />
//             </div>
//           </div>
//         </section>
//       )}
//     </div>
//   );
// };

// export default Step3Customization;



import type { FormData } from "@/data/eventData";
import {
  ENTREES, PLATS, DESSERTS, BOISSONS,
  VEHICLE_TYPES, DECO_STYLES, DECO_COLORS, DECO_ELEMENTS,
  MUSIC_GENRES, DJ_EQUIPMENT, PHOTO_TYPES, PHOTO_DURATIONS, PHOTO_OPTIONS,
  SALLE_ZONES, SALLE_CAPACITIES, SALLE_EQUIPMENTS,
} from "@/data/eventData";
import ChipSelect from "@/components/ChipSelect";
import { Minus, Plus, ChevronDown, ChevronUp } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

interface Step3Props {
  data: FormData;
  onChange: (updates: Partial<FormData>) => void;
}

const toggleArr = (arr: string[], item: string) =>
  arr.includes(item) ? arr.filter((x) => x !== item) : [...arr, item];

const SectionTitle = ({ icon, title, count }: { icon: string; title: string; count?: number }) => (
  <div className="flex items-center justify-between mb-4 pb-3 border-b border-gray-100">
    <div className="flex items-center gap-2">
      <span className="text-xl">{icon}</span>
      <h3 className="text-base font-medium text-gray-900">{title}</h3>
    </div>
    {count !== undefined && count > 0 && (
      <span className="text-xs text-gray-400">{count} sélection(s)</span>
    )}
  </div>
);

const Stepper = ({ value, onChange, min = 1, max = 20, label }: { value: number; onChange: (v: number) => void; min?: number; max?: number; label?: string }) => (
  <div className="flex items-center justify-between">
    {label && <span className="text-sm text-gray-600">{label}</span>}
    <div className="flex items-center gap-2">
      <button
        type="button"
        onClick={() => onChange(Math.max(min, value - 1))}
        className="w-8 h-8 rounded-lg border border-gray-200 bg-white flex items-center justify-center hover:bg-gray-50 transition-colors"
      >
        <Minus className="w-3.5 h-3.5 text-gray-600" />
      </button>
      <span className="text-base font-medium text-gray-900 w-8 text-center">{value}</span>
      <button
        type="button"
        onClick={() => onChange(Math.min(max, value + 1))}
        className="w-8 h-8 rounded-lg border border-gray-200 bg-white flex items-center justify-center hover:bg-gray-50 transition-colors"
      >
        <Plus className="w-3.5 h-3.5 text-gray-600" />
      </button>
    </div>
  </div>
);

const Section = ({ children, isVisible = true }: { children: React.ReactNode; isVisible?: boolean }) => (
  <AnimatePresence>
    {isVisible && (
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.3 }}
        className="bg-white rounded-lg border border-gray-100 p-5 shadow-sm"
      >
        {children}
      </motion.div>
    )}
  </AnimatePresence>
);

const Step3Customization = ({ data, onChange }: Step3Props) => {
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    traiteur: true,
    voiture: true,
    decoration: true,
    dj: true,
    photo: true,
    salle: true,
  });

  const toggleSection = (section: string) => {
    setOpenSections(prev => ({ ...prev, [section]: !prev[section] }));
  };

  const has = (s: string) => data.services.includes(s as any);
  const selectedServicesCount = data.services.length;

  if (selectedServicesCount === 0) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="text-center py-12"
      >
        <div className="w-16 h-16 rounded-full bg-gray-50 flex items-center justify-center mx-auto mb-4">
          {/* <Sparkles className="w-8 h-8 text-gray-300" /> */}
        </div>
        <p className="text-gray-500 text-sm">
          Aucun service sélectionné
        </p>
        <p className="text-gray-400 text-xs mt-1">
          Retournez à l'étape précédente pour choisir vos services
        </p>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="space-y-6"
    >
      {/* Header */}
      <div className="text-center mb-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gray-50 text-gray-600 text-xs font-medium mb-4">
          {/* <Sparkles className="w-3.5 h-3.5 text-primary" /> */}
          <span>Étape 3 / 4</span>
        </div>
        <h2 className="text-xl md:text-2xl font-light text-gray-900">
          Personnalisons
          <span className="font-semibold block text-primary mt-1">
            vos choix
          </span>
        </h2>
        <p className="text-gray-500 text-sm mt-2 max-w-md mx-auto">
          Configurez chaque service selon vos préférences
        </p>
      </div>

      {/* TRAITEUR */}
      {has("traiteur") && (
        <Section isVisible={openSections.traiteur}>
          <button
            onClick={() => toggleSection("traiteur")}
            className="w-full flex items-center justify-between"
          >
            <SectionTitle 
              icon="🍽️" 
              title="Traiteur" 
              count={data.menuOption === "compose" 
                ? data.entrees.length + data.plats.length + data.desserts.length + data.boissons.length
                : data.chefPreferences ? 1 : 0}
            />
            {openSections.traiteur ? (
              <ChevronUp className="w-4 h-4 text-gray-400" />
            ) : (
              <ChevronDown className="w-4 h-4 text-gray-400" />
            )}
          </button>

          <AnimatePresence>
            {openSections.traiteur && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <div className="space-y-5 pt-4">
                  <div className="flex gap-3">
                    {(["compose", "chef"] as const).map((opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => onChange({ menuOption: data.menuOption === opt ? "" : opt })}
                        className={`flex-1 py-2.5 px-4 rounded-lg border text-sm font-medium transition-all ${
                          data.menuOption === opt
                            ? "border-primary bg-primary/5 text-primary"
                            : "border-gray-200 text-gray-600 hover:border-gray-300"
                        }`}
                      >
                        {opt === "compose" ? "🍴 Je compose" : "👨‍🍳 Confiance au chef"}
                      </button>
                    ))}
                  </div>

                  {data.menuOption === "compose" && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="space-y-4"
                    >
                      <div>
                        <label className="block text-xs font-medium text-gray-700 mb-2">Entrées</label>
                        <ChipSelect items={ENTREES} selected={data.entrees} onToggle={(i) => onChange({ entrees: toggleArr(data.entrees, i) })} />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-gray-700 mb-2">Plats principaux</label>
                        <ChipSelect items={PLATS} selected={data.plats} onToggle={(i) => onChange({ plats: toggleArr(data.plats, i) })} />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-gray-700 mb-2">Desserts</label>
                        <ChipSelect items={DESSERTS} selected={data.desserts} onToggle={(i) => onChange({ desserts: toggleArr(data.desserts, i) })} />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-gray-700 mb-2">Boissons</label>
                        <ChipSelect items={BOISSONS} selected={data.boissons} onToggle={(i) => onChange({ boissons: toggleArr(data.boissons, i) })} />
                      </div>
                    </motion.div>
                  )}

                  {data.menuOption === "chef" && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                    >
                      <label className="block text-xs font-medium text-gray-700 mb-2">Préférences / Allergies</label>
                      <textarea
                        value={data.chefPreferences}
                        onChange={(e) => onChange({ chefPreferences: e.target.value })}
                        placeholder="Indiquez vos préférences alimentaires ou allergies..."
                        className="w-full px-3 py-2 rounded-lg border border-gray-200 bg-white text-gray-900 text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all resize-none h-20"
                      />
                    </motion.div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </Section>
      )}

      {/* VOITURE */}
      {has("voiture") && (
        <Section isVisible={openSections.voiture}>
          <button
            onClick={() => toggleSection("voiture")}
            className="w-full flex items-center justify-between"
          >
            <SectionTitle icon="🚗" title="Voitures de prestige" count={data.vehicleCount + data.vehicleTypes.length} />
            {openSections.voiture ? (
              <ChevronUp className="w-4 h-4 text-gray-400" />
            ) : (
              <ChevronDown className="w-4 h-4 text-gray-400" />
            )}
          </button>

          <AnimatePresence>
            {openSections.voiture && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <div className="space-y-4 pt-4">
                  <Stepper value={data.vehicleCount} onChange={(v) => onChange({ vehicleCount: v })} label="Nombre de véhicules" />
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-2">Types de véhicules</label>
                    <ChipSelect items={VEHICLE_TYPES} selected={data.vehicleTypes} onToggle={(i) => onChange({ vehicleTypes: toggleArr(data.vehicleTypes, i) })} />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-gray-600">Chauffeur inclus</span>
                    <button
                      type="button"
                      onClick={() => onChange({ chauffeur: !data.chauffeur })}
                      className={`w-10 h-5 rounded-full transition-all duration-200 relative ${data.chauffeur ? "bg-primary" : "bg-gray-200"}`}
                    >
                      <span
                        className={`absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-all duration-200 ${
                          data.chauffeur ? "left-5" : "left-0.5"
                        }`}
                      />
                    </button>
                  </div>
                  <Stepper value={data.cortegeCount} onChange={(v) => onChange({ cortegeCount: v })} label="Cortège" />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </Section>
      )}

      {/* DÉCORATION */}
      {has("decoration") && (
        <Section isVisible={openSections.decoration}>
          <button
            onClick={() => toggleSection("decoration")}
            className="w-full flex items-center justify-between"
          >
            <SectionTitle icon="✨" title="Décoration" count={data.decoColors.length + data.decoElements.length} />
            {openSections.decoration ? (
              <ChevronUp className="w-4 h-4 text-gray-400" />
            ) : (
              <ChevronDown className="w-4 h-4 text-gray-400" />
            )}
          </button>

          <AnimatePresence>
            {openSections.decoration && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <div className="space-y-4 pt-4">
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-2">Style souhaité</label>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                      {DECO_STYLES.map((style) => (
                        <button
                          key={style}
                          type="button"
                          onClick={() => onChange({ decoStyle: data.decoStyle === style ? "" : style })}
                          className={`py-2 px-3 rounded-lg border text-xs font-medium transition-all ${
                            data.decoStyle === style
                              ? "border-primary bg-primary/5 text-primary"
                              : "border-gray-200 text-gray-600 hover:border-gray-300"
                          }`}
                        >
                          {style}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-2">Couleurs dominantes</label>
                    <div className="flex flex-wrap gap-2">
                      {DECO_COLORS.map((c) => {
                        const isActive = data.decoColors.includes(c.id);
                        return (
                          <button
                            key={c.id}
                            type="button"
                            onClick={() => onChange({ decoColors: toggleArr(data.decoColors, c.id) })}
                            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-full border text-xs font-medium transition-all ${
                              isActive ? "border-primary bg-primary/5" : "border-gray-200 hover:border-gray-300"
                            }`}
                          >
                            <span className="w-3 h-3 rounded-full" style={{ backgroundColor: c.color }} />
                            {c.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-2">Éléments souhaités</label>
                    <ChipSelect items={DECO_ELEMENTS} selected={data.decoElements} onToggle={(i) => onChange({ decoElements: toggleArr(data.decoElements, i) })} />
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </Section>
      )}

      {/* DJ */}
      {has("dj") && (
        <Section isVisible={openSections.dj}>
          <button
            onClick={() => toggleSection("dj")}
            className="w-full flex items-center justify-between"
          >
            <SectionTitle icon="🎵" title="DJ / Animation" count={data.djEquipment.length} />
            {openSections.dj ? (
              <ChevronUp className="w-4 h-4 text-gray-400" />
            ) : (
              <ChevronDown className="w-4 h-4 text-gray-400" />
            )}
          </button>

          <AnimatePresence>
            {openSections.dj && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <div className="space-y-4 pt-4">
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-2">Genre musical</label>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                      {MUSIC_GENRES.map((g) => (
                        <button
                          key={g}
                          type="button"
                          onClick={() => onChange({ musicGenre: data.musicGenre === g ? "" : g })}
                          className={`py-2 px-3 rounded-lg border text-xs font-medium transition-all ${
                            data.musicGenre === g
                              ? "border-primary bg-primary/5 text-primary"
                              : "border-gray-200 text-gray-600 hover:border-gray-300"
                          }`}
                        >
                          {g}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-2">Artistes spécifiques</label>
                    <input
                      type="text"
                      value={data.artists}
                      onChange={(e) => onChange({ artists: e.target.value })}
                      placeholder="Ex: Magic System, Serge Beynaud..."
                      className="w-full px-3 py-2 rounded-lg border border-gray-200 bg-white text-gray-900 text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-2">Matériel supplémentaire</label>
                    <ChipSelect items={DJ_EQUIPMENT} selected={data.djEquipment} onToggle={(i) => onChange({ djEquipment: toggleArr(data.djEquipment, i) })} />
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </Section>
      )}

      {/* PHOTO */}
      {has("photo") && (
        <Section isVisible={openSections.photo}>
          <button
            onClick={() => toggleSection("photo")}
            className="w-full flex items-center justify-between"
          >
            <SectionTitle icon="📸" title="Photographe / Vidéaste" count={data.photoOptions.length} />
            {openSections.photo ? (
              <ChevronUp className="w-4 h-4 text-gray-400" />
            ) : (
              <ChevronDown className="w-4 h-4 text-gray-400" />
            )}
          </button>

          <AnimatePresence>
            {openSections.photo && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <div className="space-y-4 pt-4">
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-2">Type de prestation</label>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                      {PHOTO_TYPES.map((t) => (
                        <button
                          key={t}
                          type="button"
                          onClick={() => onChange({ photoType: data.photoType === t ? "" : t })}
                          className={`py-2 px-3 rounded-lg border text-xs font-medium transition-all ${
                            data.photoType === t
                              ? "border-primary bg-primary/5 text-primary"
                              : "border-gray-200 text-gray-600 hover:border-gray-300"
                          }`}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-2">Durée</label>
                    <div className="grid grid-cols-2 gap-2">
                      {PHOTO_DURATIONS.map((d) => (
                        <button
                          key={d}
                          type="button"
                          onClick={() => onChange({ photoDuration: data.photoDuration === d ? "" : d })}
                          className={`py-2 px-3 rounded-lg border text-xs font-medium transition-all ${
                            data.photoDuration === d
                              ? "border-primary bg-primary/5 text-primary"
                              : "border-gray-200 text-gray-600 hover:border-gray-300"
                          }`}
                        >
                          {d}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-2">Options</label>
                    <ChipSelect items={PHOTO_OPTIONS} selected={data.photoOptions} onToggle={(i) => onChange({ photoOptions: toggleArr(data.photoOptions, i) })} />
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </Section>
      )}

      {/* SALLE */}
      {has("salle") && (
        <Section isVisible={openSections.salle}>
          <button
            onClick={() => toggleSection("salle")}
            className="w-full flex items-center justify-between"
          >
            <SectionTitle icon="🏛️" title="Salle de réception" count={data.salleEquipments.length} />
            {openSections.salle ? (
              <ChevronUp className="w-4 h-4 text-gray-400" />
            ) : (
              <ChevronDown className="w-4 h-4 text-gray-400" />
            )}
          </button>

          <AnimatePresence>
            {openSections.salle && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <div className="space-y-4 pt-4">
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-2">Zone géographique</label>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                      {SALLE_ZONES.map((z) => (
                        <button
                          key={z}
                          type="button"
                          onClick={() => onChange({ salleZone: data.salleZone === z ? "" : z })}
                          className={`py-2 px-3 rounded-lg border text-xs font-medium transition-all ${
                            data.salleZone === z
                              ? "border-primary bg-primary/5 text-primary"
                              : "border-gray-200 text-gray-600 hover:border-gray-300"
                          }`}
                        >
                          {z}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-2">Capacité</label>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                      {SALLE_CAPACITIES.map((c) => (
                        <button
                          key={c}
                          type="button"
                          onClick={() => onChange({ salleCapacity: data.salleCapacity === c ? "" : c })}
                          className={`py-2 px-3 rounded-lg border text-xs font-medium transition-all ${
                            data.salleCapacity === c
                              ? "border-primary bg-primary/5 text-primary"
                              : "border-gray-200 text-gray-600 hover:border-gray-300"
                          }`}
                        >
                          {c}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-2">Équipements souhaités</label>
                    <ChipSelect items={SALLE_EQUIPMENTS} selected={data.salleEquipments} onToggle={(i) => onChange({ salleEquipments: toggleArr(data.salleEquipments, i) })} />
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </Section>
      )}

      {/* Progress indicator */}
      <div className="pt-4">
        <div className="h-1 bg-gray-100 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: "0%" }}
            animate={{ width: "75%" }}
            transition={{ duration: 0.5 }}
            className="h-full bg-primary rounded-full"
          />
        </div>
        <div className="flex justify-between text-xs text-gray-400 mt-3">
          <span>Informations</span>
          <span>Services</span>
          <span className="text-primary font-medium">Détails</span>
          <span>Contact</span>
        </div>
      </div>
    </motion.div>
  );
};

export default Step3Customization;