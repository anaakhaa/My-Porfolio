import { eq } from 'drizzle-orm';
import { db } from './index.ts';
import { users } from './schema.ts';

export async function getOrCreateUser(
  uid: string,
  email: string,
  displayName?: string | null
) {
  try {
    const cleanName = displayName?.trim().slice(0, 100) || null;
    const result = await db
      .insert(users)
      .values({
        uid,
        email,
        displayName: cleanName,
      })
      .onConflictDoUpdate({
        target: users.uid,
        set: {
          email,
          ...(cleanName ? { displayName: cleanName } : {}),
        },
      })
      .returning();

    return result[0];
  } catch (error) {
    console.error('Failed to synchronize user profile:', error);
    throw new Error('Unable to synchronize user account.', { cause: error });
  }
}

export async function getUserByUid(uid: string) {
  try {
    const rows = await db.select().from(users).where(eq(users.uid, uid)).limit(1);
    return rows[0] ?? null;
  } catch (error) {
    console.error('Failed to look up user by UID:', error);
    throw new Error('Unable to look up user account.', { cause: error });
  }
}
