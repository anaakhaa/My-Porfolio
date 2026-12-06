import { and, count, desc, eq } from 'drizzle-orm';
import { db } from './index.ts';
import { endorsements, inquiries, translationLogs, users } from './schema.ts';

export async function createInquiry(senderName: string, senderEmail: string, message: string) {
  try {
    const rows = await db
      .insert(inquiries)
      .values({
        senderName,
        senderEmail,
        message,
        status: 'new',
      })
      .returning();
    return rows[0];
  } catch (error) {
    console.error('Database error creating inquiry:', error);
    throw new Error('Unable to record inquiry at this time.', { cause: error });
  }
}

export async function listInquiries() {
  try {
    return await db.select().from(inquiries).orderBy(desc(inquiries.createdAt)).limit(50);
  } catch (error) {
    console.error('Database error listing inquiries:', error);
    throw new Error('Unable to load inquiries at this time.', { cause: error });
  }
}

export async function updateInquiryStatus(id: number, status: 'new' | 'reviewed' | 'replied') {
  try {
    const rows = await db
      .update(inquiries)
      .set({ status })
      .where(eq(inquiries.id, id))
      .returning();
    return rows[0] ?? null;
  } catch (error) {
    console.error('Database error updating inquiry status:', error);
    throw new Error('Unable to update inquiry status.', { cause: error });
  }
}

export async function deleteInquiry(id: number) {
  try {
    const rows = await db.delete(inquiries).where(eq(inquiries.id, id)).returning();
    return rows[0] ?? null;
  } catch (error) {
    console.error('Database error deleting inquiry:', error);
    throw new Error('Unable to delete inquiry.', { cause: error });
  }
}

export async function listEndorsements() {
  try {
    return await db
      .select({
        id: endorsements.id,
        authorName: endorsements.authorName,
        authorRole: endorsements.authorRole,
        focusArea: endorsements.focusArea,
        comment: endorsements.comment,
        createdAt: endorsements.createdAt,
        authorUid: users.uid,
      })
      .from(endorsements)
      .innerJoin(users, eq(endorsements.userId, users.id))
      .orderBy(desc(endorsements.createdAt))
      .limit(30);
  } catch (error) {
    console.error('Database error listing endorsements:', error);
    throw new Error('Unable to load endorsements.', { cause: error });
  }
}

export async function createEndorsement(
  userId: number,
  authorName: string,
  authorRole: string,
  focusArea: string,
  comment: string
) {
  try {
    const rows = await db
      .insert(endorsements)
      .values({
        userId,
        authorName,
        authorRole,
        focusArea,
        comment,
      })
      .returning();
    return rows[0];
  } catch (error) {
    console.error('Database error creating endorsement:', error);
    throw new Error('Unable to save endorsement.', { cause: error });
  }
}

export async function deleteEndorsementForUser(id: number, userUid: string, isOwner: boolean) {
  try {
    if (isOwner) {
      const rows = await db.delete(endorsements).where(eq(endorsements.id, id)).returning();
      return rows[0] ?? null;
    }

    const userRows = await db.select().from(users).where(eq(users.uid, userUid)).limit(1);
    const dbUser = userRows[0];
    if (!dbUser) return null;

    const rows = await db
      .delete(endorsements)
      .where(and(eq(endorsements.id, id), eq(endorsements.userId, dbUser.id)))
      .returning();
    return rows[0] ?? null;
  } catch (error) {
    console.error('Database error deleting endorsement:', error);
    throw new Error('Unable to remove endorsement.', { cause: error });
  }
}

export async function listTranslationsForUser(userUid: string) {
  try {
    return await db
      .select({
        id: translationLogs.id,
        targetLanguage: translationLogs.targetLanguage,
        sourceText: translationLogs.sourceText,
        translatedText: translationLogs.translatedText,
        createdAt: translationLogs.createdAt,
      })
      .from(translationLogs)
      .innerJoin(users, eq(translationLogs.userId, users.id))
      .where(eq(users.uid, userUid))
      .orderBy(desc(translationLogs.createdAt))
      .limit(25);
  } catch (error) {
    console.error('Database error listing translation logs:', error);
    throw new Error('Unable to load saved translations.', { cause: error });
  }
}

export async function createTranslationLog(
  userId: number,
  targetLanguage: string,
  sourceText: string,
  translatedText: string
) {
  try {
    const rows = await db
      .insert(translationLogs)
      .values({
        userId,
        targetLanguage,
        sourceText,
        translatedText,
      })
      .returning();
    return rows[0];
  } catch (error) {
    console.error('Database error saving translation log:', error);
    throw new Error('Unable to save translation note.', { cause: error });
  }
}

export async function deleteTranslationLog(id: number, userUid: string) {
  try {
    const userRows = await db.select().from(users).where(eq(users.uid, userUid)).limit(1);
    const dbUser = userRows[0];
    if (!dbUser) return null;

    const rows = await db
      .delete(translationLogs)
      .where(and(eq(translationLogs.id, id), eq(translationLogs.userId, dbUser.id)))
      .returning();
    return rows[0] ?? null;
  } catch (error) {
    console.error('Database error deleting translation log:', error);
    throw new Error('Unable to remove translation note.', { cause: error });
  }
}

export async function getPortfolioMetricsSummary() {
  try {
    const [endorsementCountRows, inquiryCountRows] = await Promise.all([
      db.select({ value: count() }).from(endorsements),
      db.select({ value: count() }).from(inquiries),
    ]);
    return {
      endorsementCount: Number(endorsementCountRows[0]?.value ?? 0),
      inquiryCount: Number(inquiryCountRows[0]?.value ?? 0),
    };
  } catch (error) {
    console.error('Database error reading portfolio summary:', error);
    throw new Error('Unable to fetch portfolio summary.', { cause: error });
  }
}
