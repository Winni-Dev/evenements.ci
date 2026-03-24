// import { EVENT_TYPES } from "@/data/eventData";
// import type { FormData } from "@/data/eventData";

// interface Step1Props {
//   data: FormData;
//   onChange: (updates: Partial<FormData>) => void;
// }

// const Step1BasicInfo = ({ data, onChange }: Step1Props) => {
//   return (
//     <div className="animate-slide-in-right space-y-8">
//       <div className="text-center mb-6">
//         <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground">
//           Quel événement organisez-vous ?
//         </h2>
//         <p className="text-muted-foreground font-body mt-2">
//           Commençons par les bases pour personnaliser votre expérience.
//         </p>
//       </div>

//       {/* Event Type */}
//       <div>
//         <label className="block text-sm font-body font-semibold text-foreground mb-3">
//           Type d'événement
//         </label>
//         <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
//           {EVENT_TYPES.map((evt) => (
//             <button
//               key={evt.id}
//               type="button"
//               onClick={() =>
//                 onChange({ eventType: data.eventType === evt.id ? "" : evt.id })
//               }
//               className={`flex flex-col items-center gap-2 p-4 rounded-lg border-2 transition-all duration-200 ${
//                 data.eventType === evt.id
//                   ? "border-accent bg-accent/10 shadow-gold"
//                   : "border-border bg-card hover:border-primary/30 hover:shadow-card"
//               }`}
//             >
//               <span className="text-2xl">{evt.icon}</span>
//               <span className="text-sm font-body font-medium text-foreground">{evt.label}</span>
//             </button>
//           ))}
//         </div>
//       </div>

//       {/* Date */}
//       <div>
//         <label className="block text-sm font-body font-semibold text-foreground mb-2">
//           Date souhaitée
//         </label>
//         <input
//           type="date"
//           value={data.date}
//           onChange={(e) => onChange({ date: e.target.value })}
//           className="w-full px-4 py-3 rounded-lg border border-input bg-card text-foreground font-body focus:outline-none focus:ring-2 focus:ring-ring"
//         />
//       </div>

//       {/* Guests */}
//       <div>
//         <label className="block text-sm font-body font-semibold text-foreground mb-2">
//           Nombre d'invités : <span className="text-accent font-bold">{data.guests}</span>
//         </label>
//         <input
//           type="range"
//           min={10}
//           max={2000}
//           step={10}
//           value={data.guests}
//           onChange={(e) => onChange({ guests: Number(e.target.value) })}
//           className="w-full accent-accent"
//         />
//         <div className="flex justify-between text-xs text-muted-foreground font-body mt-1">
//           <span>10</span><span>500</span><span>1000</span><span>2000</span>
//         </div>
//       </div>

//       {/* Location */}
//       <div>
//         <label className="block text-sm font-body font-semibold text-foreground mb-2">
//           Lieu (ville / quartier)
//         </label>
//         <input
//           type="text"
//           value={data.location}
//           onChange={(e) => onChange({ location: e.target.value })}
//           placeholder="Ex: Cocody, Abidjan"
//           className="w-full px-4 py-3 rounded-lg border border-input bg-card text-foreground font-body placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
//         />
//       </div>
//     </div>
//   );
// };

// export default Step1BasicInfo;



import { EVENT_TYPES } from "@/data/eventData";
import type { FormData } from "@/data/eventData";
import { Calendar, Users, MapPin } from "lucide-react";
import { motion } from "framer-motion";

interface Step1Props {
  data: FormData;
  onChange: (updates: Partial<FormData>) => void;
}

const Step1BasicInfo = ({ data, onChange }: Step1Props) => {
  const formatGuests = (value: number) => {
    if (value >= 1000) return `${(value / 1000).toFixed(0)}k`;
    return value.toString();
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.4 }}
      className="space-y-7"
    >
      {/* Header */}
      <div className="text-center mb-5">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gray-50 text-gray-600 text-xs font-medium mb-4">
          {/* <Sparkles className="w-3.5 h-3.5 text-primary" /> */}
          <span>Étape 1 / 4</span>
        </div>
        <h2 className="text-xl md:text-2xl font-light text-gray-900">
          Quel événement
          <span className="font-semibold block text-primary mt-1">
            organisez-vous ?
          </span>
        </h2>
        <p className="text-gray-500 text-sm mt-2 max-w-md mx-auto">
          Commençons par les bases pour personnaliser votre expérience
        </p>
      </div>

      {/* Event Type */}
      <div>
        <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-3">
          {/* <Sparkles className="w-4 h-4 text-primary" /> */}
          Type d'événement
        </label>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {EVENT_TYPES.map((evt, index) => (
            <motion.button
              key={evt.id}
              type="button"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              onClick={() =>
                onChange({ eventType: data.eventType === evt.id ? "" : evt.id })
              }
              className={`group relative flex flex-col items-center gap-2 p-4 rounded-lg border transition-all duration-200 ${
                data.eventType === evt.id
                  ? "border-primary bg-primary/5 shadow-sm"
                  : "border-gray-200 bg-white hover:border-gray-300 hover:shadow-sm"
              }`}
            >
              <span className="text-2xl group-hover:scale-110 transition-transform duration-200">
                {evt.icon}
              </span>
              <span className={`text-sm font-medium ${
                data.eventType === evt.id ? "text-primary" : "text-gray-700"
              }`}>
                {evt.label}
              </span>
              {data.eventType === evt.id && (
                <motion.div
                  layoutId="active-event"
                  className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-primary"
                />
              )}
            </motion.button>
          ))}
        </div>
      </div>

      {/* Date */}
      <div>
        <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-3">
          <Calendar className="w-4 h-4 text-primary" />
          Date souhaitée
        </label>
        <div className="relative">
          <input
            type="date"
            value={data.date}
            onChange={(e) => onChange({ date: e.target.value })}
            className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-white text-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
          />
        </div>
        {!data.date && (
          <p className="text-xs text-gray-400 mt-1.5">
            Sélectionnez la date de votre événement
          </p>
        )}
      </div>

      {/* Guests */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <label className="flex items-center gap-2 text-sm font-medium text-gray-700">
            <Users className="w-4 h-4 text-primary" />
            Nombre d'invités
          </label>
          <span className="text-lg font-semibold text-primary">
            {formatGuests(data.guests)}
          </span>
        </div>
        <input
          type="range"
          min={10}
          max={2000}
          step={10}
          value={data.guests}
          onChange={(e) => onChange({ guests: Number(e.target.value) })}
          className="w-full h-1.5 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-primary"
          style={{
            background: `linear-gradient(to right, #0066FF 0%, #0066FF ${(data.guests / 2000) * 100}%, #E5E7EB ${(data.guests / 2000) * 100}%, #E5E7EB 100%)`
          }}
        />
        <div className="flex justify-between text-xs text-gray-400 mt-2">
          <span>10</span>
          <span>500</span>
          <span>1000</span>
          <span>2000</span>
        </div>
        <div className="mt-2 p-3 bg-gray-50 rounded-lg">
          <p className="text-xs text-gray-600">
            <span className="font-medium text-gray-900">Idéal pour :</span>{" "}
            {data.guests <= 50 && "Événements intimes et familiaux"}
            {data.guests > 50 && data.guests <= 200 && "Réceptions et célébrations classiques"}
            {data.guests > 200 && data.guests <= 500 && "Grands événements et galas"}
            {data.guests > 500 && "Festivals et événements d'envergure"}
          </p>
        </div>
      </div>

      {/* Location */}
      <div>
        <label className="flex items-center gap-2 text-sm font-medium text-gray-700 mb-3">
          <MapPin className="w-4 h-4 text-primary" />
          Lieu de l'événement
        </label>
        <input
          type="text"
          value={data.location}
          onChange={(e) => onChange({ location: e.target.value })}
          placeholder="Ex: Cocody, Abidjan"
          className="w-full px-4 py-3 rounded-lg border border-gray-200 bg-white text-gray-900 text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
        />
        <p className="text-xs text-gray-400 mt-1.5">
          Indiquez la ville ou le quartier pour des prestataires proches
        </p>
      </div>

      {/* Progress indicator */}
      <div className="pt-2">
        <div className="h-1 bg-gray-100 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: "0%" }}
            animate={{ width: "25%" }}
            transition={{ duration: 0.5 }}
            className="h-full bg-primary rounded-full"
          />
        </div>
        <p className="text-center text-xs text-gray-400 mt-3">
          Tous les champs sont obligatoires
        </p>
      </div>
    </motion.div>
  );
};

export default Step1BasicInfo;