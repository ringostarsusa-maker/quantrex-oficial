import { MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { useLocation } from 'wouter';

export function WhatsAppButton() {
  const [location] = useLocation();
  const whatsappNumber = '2396342002'; // 239-634-2002
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=Olá%20Quantrex,%20gostaria%20de%20saber%20mais%20sobre%20seus%20serviços`;

  if (location === '/sandbox' || location === '/dashboard/demo') {
    return null;
  }

  return (
    <motion.a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-6 right-6 z-40 flex items-center justify-center w-14 h-14 rounded-full bg-gradient-to-br from-[oklch(0.865_0.127_192.524)] to-[oklch(0.795_0.145_85.873)] shadow-lg hover:shadow-xl transition-shadow duration-300 group"
      aria-label="Chat on WhatsApp"
    >
      <MessageCircle className="w-6 h-6 text-white" />
      <span className="absolute -top-12 right-0 bg-[oklch(0.1_0.005_285.823)] text-[oklch(0.865_0.127_192.524)] px-3 py-2 rounded-lg text-sm font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
        Chat com a gente
      </span>
    </motion.a>
  );
}
