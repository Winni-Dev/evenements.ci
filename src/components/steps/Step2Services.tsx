// import { SERVICES } from "@/data/eventData";
// import type { FormData, ServiceId } from "@/data/eventData";
// import { Check } from "lucide-react";

// interface Step2Props {
//   data: FormData;
//   onChange: (updates: Partial<FormData>) => void;
// }

// const Step2Services = ({ data, onChange }: Step2Props) => {
//   const toggleService = (id: ServiceId) => {
//     const current = data.services;
//     const next = current.includes(id)
//       ? current.filter((s) => s !== id)
//       : [...current, id];
//     onChange({ services: next });
//   };

//   return (
//     <div className="animate-slide-in-right space-y-8">
//       <div className="text-center mb-6">
//         <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground">
//           De quels services avez-vous besoin ?
//         </h2>
//         <p className="text-muted-foreground font-body mt-2">
//           Sélectionnez tous les services souhaités. Nous personnaliserons chacun ensuite.
//         </p>
//       </div>

//       <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
//         {SERVICES.map((svc) => {
//           const isActive = data.services.includes(svc.id as ServiceId);
//           return (
//             <button
//               key={svc.id}
//               type="button"
//               onClick={() => toggleService(svc.id as ServiceId)}
//               className={`relative flex flex-col items-center gap-3 p-6 rounded-xl border-2 transition-all duration-200 ${
//                 isActive
//                   ? "border-accent bg-accent/5 shadow-gold"
//                   : "border-border bg-card hover:border-primary/30 hover:shadow-card"
//               }`}
//             >
//               {isActive && (
//                 <div className="absolute top-2 right-2 w-6 h-6 rounded-full bg-accent flex items-center justify-center">
//                   <Check className="w-4 h-4 text-accent-foreground" />
//                 </div>
//               )}
//               <span className="text-3xl">{svc.icon}</span>
//               <span className="text-sm font-body font-semibold text-foreground text-center">{svc.label}</span>
//             </button>
//           );
//         })}
//       </div>
//     </div>
//   );
// };

// export default Step2Services;


import { SERVICES } from "@/data/eventData";
import type { FormData, ServiceId } from "@/data/eventData";
import { Check, Grid3x3 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface Step2Props {
  data: FormData;
  onChange: (updates: Partial<FormData>) => void;
}

const Step2Services = ({ data, onChange }: Step2Props) => {
  const toggleService = (id: ServiceId) => {
    const current = data.services;
    const next = current.includes(id)
      ? current.filter((s) => s !== id)
      : [...current, id];
    onChange({ services: next });
  };

  const selectedCount = data.services.length;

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
          <span>Étape 2 / 4</span>
        </div>
        <h2 className="text-xl md:text-2xl font-light text-gray-900">
          De quels services
          <span className="font-semibold block text-primary mt-1">
            avez-vous besoin ?
          </span>
        </h2>
        <p className="text-gray-500 text-sm mt-2 max-w-md mx-auto">
          Sélectionnez tous les services souhaités
        </p>
      </div>

      {/* Selection counter */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Grid3x3 className="w-4 h-4 text-gray-400" />
          <span className="text-sm text-gray-500">
            Services sélectionnés
          </span>
        </div>
        <motion.div
          key={selectedCount}
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="px-3 py-1 rounded-full bg-gray-50"
        >
          <span className="text-sm font-medium text-gray-700">
            {selectedCount} / {SERVICES.length}
          </span>
        </motion.div>
      </div>

      {/* Services grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        {SERVICES.map((svc, index) => {
          const isActive = data.services.includes(svc.id as ServiceId);
          return (
            <motion.button
              key={svc.id}
              type="button"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              onClick={() => toggleService(svc.id as ServiceId)}
              className={`group relative flex flex-col items-center gap-2 p-5 rounded-lg border transition-all duration-200 ${
                isActive
                  ? "border-primary bg-primary/5 shadow-sm"
                  : "border-gray-200 bg-white hover:border-gray-300 hover:shadow-sm"
              }`}
            >
              {/* Checkmark badge */}
              <AnimatePresence>
                {isActive && (
                  <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0, opacity: 0 }}
                    className="absolute top-2 right-2 w-5 h-5 rounded-full bg-primary flex items-center justify-center shadow-sm"
                  >
                    <Check className="w-3 h-3 text-white" />
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Icon */}
              <motion.span 
                className="text-3xl group-hover:scale-110 transition-transform duration-200"
                whileHover={{ scale: 1.05 }}
              >
                {svc.icon}
              </motion.span>

              {/* Label */}
              <span className={`text-sm font-medium text-center ${
                isActive ? "text-primary" : "text-gray-700"
              }`}>
                {svc.label}
              </span>

              {/* Active indicator dot */}
              {isActive && (
                <motion.div
                  layoutId="active-service-dot"
                  className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-1 h-1 rounded-full bg-primary"
                />
              )}
            </motion.button>
          );
        })}
      </div>

      {/* Selected services preview */}
      <AnimatePresence>
        {selectedCount > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="mt-4 p-4 bg-gray-50 rounded-lg"
          >
            <p className="text-xs font-medium text-gray-600 mb-2">
              Services sélectionnés :
            </p>
            <div className="flex flex-wrap gap-2">
              {SERVICES.filter(s => data.services.includes(s.id as ServiceId)).map(service => (
                <span
                  key={service.id}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white border border-gray-200 text-xs text-gray-700"
                >
                  <span className="text-sm">{service.icon}</span>
                  <span>{service.label}</span>
                </span>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Progress indicator */}
      <div className="pt-2">
        <div className="h-1 bg-gray-100 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: "0%" }}
            animate={{ width: "50%" }}
            transition={{ duration: 0.5 }}
            className="h-full bg-primary rounded-full"
          />
        </div>
        <div className="flex justify-between text-xs text-gray-400 mt-3">
          <span>Informations</span>
          <span className="text-primary font-medium">Services</span>
          <span>Détails</span>
          <span>Contact</span>
        </div>
      </div>

      {/* Empty state hint */}
      {selectedCount === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center pt-2"
        >
          <p className="text-xs text-gray-400">
            Cliquez sur les services qui vous intéressent
          </p>
        </motion.div>
      )}
    </motion.div>
  );
};

export default Step2Services;