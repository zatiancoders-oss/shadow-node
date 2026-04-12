import { db } from "./firebase";
export { db };
export const prisma = db as any; // Alias for backward compatibility during migration
