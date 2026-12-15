export const getJwtSecret = (): string =>
  process.env.JWT_SECRET ?? 'setup-id-jwt-secret-key-2026';
