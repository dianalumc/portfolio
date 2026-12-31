export const profile = {
  name: 'Diana Lu',
  email: 'dianalu.mc.info@gmail.com',
  phone: '900 217 417',
  phoneHref: 'tel:+51900217417',
  /**
   * Ruta del CV, p. ej. '/assets/CV-DianaLu.pdf' (el archivo va en public/assets).
   * Mientras sea null, el botón "Descargar CV" aparece desactivado.
   */
  cvUrl: null as string | null,
  /** Dos o tres líneas. Falta decir qué tipo de trabajo busca ahora. */
  about:
    'Me encantan mis dos profesiones: soy ingeniera de sistemas y diseñadora gráfica. Uno la lógica del frontend con la sensibilidad del diseño para crear productos que funcionan y sacan una sonrisa.',
};
