import { motion } from 'framer-motion';
import { clients } from '../data/portfolioData';

/**
 * Section 10: Clients
 * Supports up to 6 editable client entries from src/data/portfolioData.js.
 * Unfilled / hidden placeholders are automatically omitted so no fake clients appear.
 */
export default function ClientsSection() {
  const visibleClients = clients.filter(
    (client) => client.visible && client.name.trim().length > 0
  );

  if (visibleClients.length === 0) {
    return null;
  }

  return (
    <section
      id="clients"
      aria-label="Clients"
      className="w-full bg-[#0A0A23] px-4 py-16 md:px-[30px] md:py-20"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="mx-auto max-w-[1160px] text-center"
      >
        <h2 className="text-gradient-brand text-[clamp(28px,3.6vw,32px)] font-bold leading-[1.25]">
          Clients
        </h2>
        <p className="mx-auto mt-3 max-w-[540px] text-[15px] leading-[1.6] text-[#D1D1DC] md:text-[16px]">
          Working with creators, businesses and brands to turn their ideas into
          engaging video experiences.
        </p>

        <div className="mt-12 grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-6">
          {visibleClients.map((client, idx) => (
            <motion.div
              key={client.id}
              initial={{ opacity: 0, scale: 0.9, y: 18 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.55,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group flex flex-col items-center text-center"
            >
              <div className="h-24 w-24 overflow-hidden rounded-full bg-[#141438] transition-transform duration-300 group-hover:scale-105">
                {client.avatar ? (
                  <img
                    src={client.avatar}
                    alt={client.name}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-[22px] font-bold text-[#FF00C8]">
                    {client.name.slice(0, 2).toUpperCase()}
                  </div>
                )}
              </div>
              <p className="mt-3 text-[15px] font-semibold text-white">{client.name}</p>
              {client.role && (
                <p className="mt-0.5 text-[13px] text-[#D1D1DC]">{client.role}</p>
              )}
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
