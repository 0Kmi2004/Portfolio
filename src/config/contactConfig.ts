export type ContactProvider = 'formspree' | 'web3forms';

/**
 * CONFIGURACIÓN DEL FORMULARIO DE CONTACTO (sin backend propio)
 *
 * Opción A — Formspree (https://formspree.io):
 *   1. Creá un formulario en Formspree apuntando a tu correo.
 *   2. Pegá tu URL en FORMSPREE_ENDPOINT (ej: 'https://formspree.io/f/xabcd123')
 *      o definí VITE_FORMSPREE_ENDPOINT en tu entorno / GitHub Actions.
 *
 * Opción B — Web3Forms (https://web3forms.com):
 *   1. Generá tu Access Key gratuita con tu correo.
 *   2. Pegá tu clave en WEB3FORMS_ACCESS_KEY
 *      o definí VITE_WEB3FORMS_ACCESS_KEY en tu entorno.
 *   3. Cambiá CONTACT_PROVIDER a 'web3forms'.
 */
export const CONTACT_CONFIG = {
  provider: 'formspree' as ContactProvider,

  // Pegá aquí tu endpoint de Formspree (ej: 'https://formspree.io/f/tu_id')
  formspreeEndpoint:
    (import.meta.env.VITE_FORMSPREE_ENDPOINT as string | undefined)?.trim() ||
    'https://formspree.io/f/TU_FORM_ID',

  // O pegá aquí tu Access Key de Web3Forms si usás provider: 'web3forms'
  web3formsAccessKey:
    (import.meta.env.VITE_WEB3FORMS_ACCESS_KEY as string | undefined)?.trim() ||
    '835d4a06-4304-4030-9ad5-6a3dc0cd49df',

  web3formsEndpoint: 'https://api.web3forms.com/submit',
};

export function isContactProviderConfigured(): boolean {
  if (CONTACT_CONFIG.provider === 'formspree') {
    const endpoint = CONTACT_CONFIG.formspreeEndpoint;
    return Boolean(
      endpoint &&
        endpoint.startsWith('https://') &&
        !endpoint.includes('TU_FORM_ID')
    );
  }

  const key = CONTACT_CONFIG.web3formsAccessKey;
  return Boolean(key && !key.includes('TU_WEB3FORMS_ACCESS_KEY'));
}
