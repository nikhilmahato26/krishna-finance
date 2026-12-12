import React from 'react';
import { motion } from 'framer-motion';
import { WhatsAppIcon } from '@/components/common/WhatsAppIcon';
import { buildDefaultWhatsAppMessage, buildWhatsAppUrl } from '@/utils/whatsapp';

export const FloatingWhatsApp: React.FC = () => {
  const href = buildWhatsAppUrl(buildDefaultWhatsAppMessage());

  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Krishna Finance on WhatsApp"
      title="Chat on WhatsApp"
      initial={{ opacity: 0, scale: 0.85, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.35 }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.95 }}
      className="group fixed bottom-20 right-4 lg:bottom-6 lg:right-6 z-40 inline-flex h-12 w-12 lg:h-14 lg:w-14 items-center justify-center rounded-full bg-[#00875F] hover:bg-[#006E4D] text-white shadow-elevated border-2 border-white/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00CFC1] focus-visible:ring-offset-2"
    >
      <WhatsAppIcon className="w-6 h-6 lg:w-7 lg:h-7" />
      <span className="pointer-events-none hidden lg:block absolute right-full mr-3 whitespace-nowrap rounded-lg bg-[#002B36] px-3 py-1.5 text-xs font-semibold text-white opacity-0 shadow-lg transition-opacity group-hover:opacity-100">
        Chat on WhatsApp
      </span>
    </motion.a>
  );
};
