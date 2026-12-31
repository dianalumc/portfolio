import { t } from '../i18n/i18n';

export const profile = {
  name: 'Diana Lu',
  email: 'dianalu.mc.info@gmail.com',
  phone: '900 217 417',
  phoneHref: 'tel:+51900217417',
  whatsappHref: `https://wa.me/51900217417?text=${encodeURIComponent(t.common.whatsapp)}`,
  /** El archivo va en public/assets. Con null, el botón "Descargar CV" aparece desactivado. */
  cvUrl: '/assets/CV_Diana_Mendoza_completo.pdf' as string | null,
};
