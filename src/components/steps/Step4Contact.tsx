// import type { FormData } from "@/data/eventData";
// import { EVENT_TYPES, SERVICES } from "@/data/eventData";

// interface Step4Props {
//   data: FormData;
//   onChange: (updates: Partial<FormData>) => void;
// }

// const Step4Contact = ({ data, onChange }: Step4Props) => {
//   const eventLabel = EVENT_TYPES.find((e) => e.id === data.eventType)?.label;
//   const selectedServices = SERVICES.filter((s) => data.services.includes(s.id as any));

//   return (
//     <div className="animate-slide-in-right space-y-8">
//       <div className="text-center mb-4">
//         <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground">
//           Dernière étape !
//         </h2>
//         <p className="text-muted-foreground font-body mt-2">
//           Laissez-nous vos coordonnées et recevez votre devis personnalisé sous 15 minutes.
//         </p>
//       </div>

//       {/* Summary */}
//       <div className="bg-card rounded-xl p-5 shadow-card border border-border">
//         <h3 className="text-sm font-body font-semibold text-muted-foreground uppercase tracking-wider mb-3">Résumé de votre demande</h3>
//         <div className="space-y-2 text-sm font-body">
//           {eventLabel && <p><span className="text-muted-foreground">Événement :</span> <span className="font-semibold text-foreground">{eventLabel}</span></p>}
//           {data.date && <p><span className="text-muted-foreground">Date :</span> <span className="font-semibold text-foreground">{new Date(data.date).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" })}</span></p>}
//           <p><span className="text-muted-foreground">Invités :</span> <span className="font-semibold text-foreground">{data.guests}</span></p>
//           {data.location && <p><span className="text-muted-foreground">Lieu :</span> <span className="font-semibold text-foreground">{data.location}</span></p>}
//           {selectedServices.length > 0 && (
//             <div className="flex flex-wrap gap-1.5 mt-2">
//               {selectedServices.map((s) => (
//                 <span key={s.id} className="px-2.5 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium">
//                   {s.icon} {s.label}
//                 </span>
//               ))}
//             </div>
//           )}
//         </div>
//       </div>

//       {/* Contact fields */}
//       <div className="space-y-4">
//         <div>
//           <label className="block text-sm font-body font-semibold text-foreground mb-2">Nom complet *</label>
//           <input
//             type="text"
//             value={data.fullName}
//             onChange={(e) => onChange({ fullName: e.target.value })}
//             placeholder="Votre nom complet"
//             className="w-full px-4 py-3 rounded-lg border border-input bg-card text-foreground font-body placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
//           />
//         </div>
//         <div>
//           <label className="block text-sm font-body font-semibold text-foreground mb-2">Téléphone WhatsApp * <span className="text-muted-foreground font-normal">(format +225)</span></label>
//           <input
//             type="tel"
//             value={data.phone}
//             onChange={(e) => onChange({ phone: e.target.value })}
//             placeholder="+225 07 XX XX XX XX"
//             className="w-full px-4 py-3 rounded-lg border border-input bg-card text-foreground font-body placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
//           />
//         </div>
//         <div>
//           <label className="block text-sm font-body font-semibold text-foreground mb-2">Message complémentaire</label>
//           <textarea
//             value={data.message}
//             onChange={(e) => onChange({ message: e.target.value })}
//             placeholder="Précisez dot, pagne, besoins particuliers..."
//             rows={3}
//             className="w-full px-4 py-3 rounded-lg border border-input bg-card text-foreground font-body placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none"
//           />
//         </div>
//         <div className="flex items-center gap-3">
//           <label className="text-sm font-body font-semibold text-foreground">Confirmation par WhatsApp</label>
//           <button
//             type="button"
//             onClick={() => onChange({ whatsappConfirm: !data.whatsappConfirm })}
//             className={`w-12 h-7 rounded-full transition-all duration-200 relative ${data.whatsappConfirm ? "bg-primary" : "bg-border"}`}
//           >
//             <span
//               className={`absolute top-0.5 w-6 h-6 rounded-full bg-card shadow transition-all duration-200 ${
//                 data.whatsappConfirm ? "left-6" : "left-0"
//               }`}
//             />
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Step4Contact;


import type { FormData } from "@/data/eventData";
import { EVENT_TYPES, SERVICES } from "@/data/eventData";
import { User, Phone, MessageSquare, Check, Calendar, MapPin, Users } from "lucide-react";
import { motion } from "framer-motion";

interface Step4Props {
  data: FormData;
  onChange: (updates: Partial<FormData>) => void;
}

const Step4Contact = ({ data, onChange }: Step4Props) => {
  const eventLabel = EVENT_TYPES.find((e) => e.id === data.eventType)?.label;
  const selectedServices = SERVICES.filter((s) => data.services.includes(s.id as any));
  const eventIcon = EVENT_TYPES.find((e) => e.id === data.eventType)?.icon;

  const formatDate = (date: string) => {
    if (!date) return "";
    try {
      return new Date(date).toLocaleDateString("fr-FR", {
        day: "numeric",
        month: "long",
        year: "numeric"
      });
    } catch {
      return date;
    }
  };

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
          <span>Étape 4 / 4</span>
        </div>
        <h2 className="text-xl md:text-2xl font-light text-gray-900">
          Dernière étape
          <span className="font-semibold block text-primary mt-1">
            presque terminé !
          </span>
        </h2>
        <p className="text-gray-500 text-sm mt-2 max-w-md mx-auto">
          Laissez-nous vos coordonnées pour recevoir votre devis personnalisé
        </p>
      </div>

      {/* Summary Card */}
      <motion.div
        initial={{ y: 10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="bg-gray-50 rounded-lg p-5 border border-gray-100"
      >
        <h3 className="text-xs font-medium text-gray-500 uppercase tracking-wider mb-3">
          Résumé de votre demande
        </h3>
        
        <div className="space-y-3">
          {/* Event type */}
          {eventLabel && (
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center text-lg shadow-sm">
                {eventIcon}
              </div>
              <div className="flex-1">
                <p className="text-xs text-gray-400">Type d'événement</p>
                <p className="text-sm font-medium text-gray-900">{eventLabel}</p>
              </div>
            </div>
          )}

          {/* Date and guests */}
          <div className="grid grid-cols-2 gap-3">
            {data.date && (
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-gray-400" />
                <div>
                  <p className="text-xs text-gray-400">Date</p>
                  <p className="text-sm font-medium text-gray-900">{formatDate(data.date)}</p>
                </div>
              </div>
            )}
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4 text-gray-400" />
              <div>
                <p className="text-xs text-gray-400">Invités</p>
                <p className="text-sm font-medium text-gray-900">{data.guests}</p>
              </div>
            </div>
          </div>

          {/* Location */}
          {data.location && (
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-gray-400" />
              <div>
                <p className="text-xs text-gray-400">Lieu</p>
                <p className="text-sm font-medium text-gray-900">{data.location}</p>
              </div>
            </div>
          )}

          {/* Services */}
          {selectedServices.length > 0 && (
            <div>
              <p className="text-xs text-gray-400 mb-2">Services sélectionnés</p>
              <div className="flex flex-wrap gap-2">
                {selectedServices.map((s) => (
                  <span
                    key={s.id}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white border border-gray-200 text-xs text-gray-700"
                  >
                    <span className="text-sm">{s.icon}</span>
                    <span>{s.label}</span>
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </motion.div>

      {/* Contact Form */}
      <motion.div
        initial={{ y: 10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
        className="space-y-4"
      >
        {/* Full Name */}
        <div>
          <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
            <User className="w-4 h-4 text-primary" />
            Nom complet
            <span className="text-xs text-red-400">*</span>
          </label>
          <input
            type="text"
            value={data.fullName}
            onChange={(e) => onChange({ fullName: e.target.value })}
            placeholder="Votre nom complet"
            className="w-full px-4 py-2.5 rounded-lg border border-gray-200 bg-white text-gray-900 text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
          />
        </div>

        {/* Phone */}
        <div>
          <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
            <Phone className="w-4 h-4 text-primary" />
            Téléphone WhatsApp
            <span className="text-xs text-red-400">*</span>
          </label>
          <input
            type="tel"
            value={data.phone}
            onChange={(e) => onChange({ phone: e.target.value })}
            placeholder="+225 07 XX XX XX XX"
            className="w-full px-4 py-2.5 rounded-lg border border-gray-200 bg-white text-gray-900 text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
          />
          <p className="text-xs text-gray-400 mt-1.5">
            Format recommandé : +225 suivi du numéro
          </p>
        </div>

        {/* Message */}
        <div>
          <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-2">
            <MessageSquare className="w-4 h-4 text-primary" />
            Message complémentaire
          </label>
          <textarea
            value={data.message}
            onChange={(e) => onChange({ message: e.target.value })}
            placeholder="Précisez dot, pagne, besoins particuliers..."
            rows={3}
            className="w-full px-4 py-2.5 rounded-lg border border-gray-200 bg-white text-gray-900 text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all resize-none"
          />
        </div>

        {/* WhatsApp confirmation toggle */}
        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
          <div className="flex-1">
            <p className="text-sm font-medium text-gray-700">Confirmation par WhatsApp</p>
            <p className="text-xs text-gray-400 mt-0.5">
              Recevez votre devis directement sur WhatsApp
            </p>
          </div>
          <button
            type="button"
            onClick={() => onChange({ whatsappConfirm: !data.whatsappConfirm })}
            className={`relative w-11 h-6 rounded-full transition-all duration-200 ${
              data.whatsappConfirm ? "bg-primary" : "bg-gray-300"
            }`}
          >
            <span
              className={`absolute top-0.5 w-5 h-5 rounded-full bg-white shadow transition-all duration-200 ${
                data.whatsappConfirm ? "right-0.5" : "left-0.5"
              }`}
            />
          </button>
        </div>

        {/* Info note */}
        <div className="flex items-start gap-2 p-3 bg-blue-50 rounded-lg">
          <Check className="w-4 h-4 text-blue-500 mt-0.5 flex-shrink-0" />
          <p className="text-xs text-blue-700">
            Nos prestataires vous contacteront dans les 15 minutes suivant l'envoi de votre demande.
            Assurez-vous d'avoir un numéro WhatsApp valide.
          </p>
        </div>
      </motion.div>

      {/* Progress indicator */}
      <div className="pt-2">
        <div className="h-1 bg-gray-100 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: 0.5 }}
            className="h-full bg-primary rounded-full"
          />
        </div>
        <div className="flex justify-between text-xs text-gray-400 mt-3">
          <span>Informations</span>
          <span>Services</span>
          <span>Détails</span>
          <span className="text-primary font-medium">Contact</span>
        </div>
      </div>
    </motion.div>
  );
};

export default Step4Contact;