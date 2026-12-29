// Sensitive fiscal and address data are supplied through private deployment settings.
// Never commit the values to this public repository.
const nif = process.env.ILI_LEGAL_NIF?.trim() || '';
const address = process.env.ILI_LEGAL_ADDRESS?.trim() || '';
const registration = process.env.ILI_LEGAL_REGISTRATION?.trim() || '';
const reviewed = process.env.ILI_LEGAL_REVIEWED === 'true' && Boolean(nif && address);
export const commercialEnabled = process.env.ILI_COMMERCIAL_ENABLED === 'true' && Boolean(reviewed && registration);
export const legal = {
  name: 'Iliana Nicolón Fiol',
  nif,
  address,
  registration,
  reviewed,
} as const;
