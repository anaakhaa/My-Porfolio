import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, User } from 'firebase/auth';
import { getFirestore, doc, getDocFromServer } from 'firebase/firestore';
import firebaseConfig from '../firebase-applet-config.json';
import { PersonalInfo } from './data/portfolioData';

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

export const OWNER_EMAIL = 'anakharejaniremesh227@gmail.com';

export function isVerifiedOwnerUser(user: User | null): boolean {
  return Boolean(
    user &&
      user.emailVerified &&
      user.email?.toLowerCase() === OWNER_EMAIL
  );
}

// Validation constants synchronized verbatim with firebase-blueprint.json
export const PROFILE_LIMITS = {
  name: { min: 1, max: 80 },
  title: { min: 1, max: 160 },
  tagline: { min: 1, max: 160 },
  summary: { min: 1, max: 1500 },
  email: { min: 3, max: 120 },
  phone: { min: 3, max: 32 },
  location: { min: 1, max: 120 },
  nationality: { min: 1, max: 60 },
  dob: { min: 1, max: 32 },
  availability: { min: 1, max: 80 },
  linkedin: { min: 8, max: 240, pattern: /^https:\/\/.*/ },
  github: { min: 8, max: 240, pattern: /^https:\/\/.*/ },
  resumePath: { min: 1, max: 240 },
} as const;

export function validateAndNormalizeProfile(info: PersonalInfo): {
  valid: boolean;
  error?: string;
  normalized?: PersonalInfo;
} {
  const normalized: PersonalInfo = {
    name: info.name.trim().slice(0, PROFILE_LIMITS.name.max),
    title: info.title.trim().slice(0, PROFILE_LIMITS.title.max),
    tagline: info.tagline.trim().slice(0, PROFILE_LIMITS.tagline.max),
    summary: info.summary.trim().slice(0, PROFILE_LIMITS.summary.max),
    email: info.email.trim().slice(0, PROFILE_LIMITS.email.max),
    phone: info.phone.trim().slice(0, PROFILE_LIMITS.phone.max),
    location: info.location.trim().slice(0, PROFILE_LIMITS.location.max),
    nationality: info.nationality.trim().slice(0, PROFILE_LIMITS.nationality.max),
    dob: info.dob.trim().slice(0, PROFILE_LIMITS.dob.max),
    availability: info.availability.trim().slice(0, PROFILE_LIMITS.availability.max),
    linkedin: info.linkedin.trim().slice(0, PROFILE_LIMITS.linkedin.max),
    github: info.github.trim().slice(0, PROFILE_LIMITS.github.max),
    resumePath: info.resumePath.trim().slice(0, PROFILE_LIMITS.resumePath.max),
  };

  if (normalized.name.length < PROFILE_LIMITS.name.min) return { valid: false, error: 'Full name is required.' };
  if (normalized.title.length < PROFILE_LIMITS.title.min) return { valid: false, error: 'Professional title is required.' };
  if (normalized.tagline.length < PROFILE_LIMITS.tagline.min) return { valid: false, error: 'Tagline is required.' };
  if (normalized.summary.length < PROFILE_LIMITS.summary.min) return { valid: false, error: 'Professional summary is required.' };
  if (normalized.email.length < PROFILE_LIMITS.email.min) return { valid: false, error: 'A valid contact email is required.' };
  if (normalized.phone.length < PROFILE_LIMITS.phone.min) return { valid: false, error: 'Phone number is required.' };
  if (normalized.location.length < PROFILE_LIMITS.location.min) return { valid: false, error: 'Location is required.' };
  if (normalized.availability.length < PROFILE_LIMITS.availability.min) return { valid: false, error: 'Availability is required.' };
  if (!PROFILE_LIMITS.linkedin.pattern.test(normalized.linkedin)) {
    return { valid: false, error: 'LinkedIn URL must start with https://' };
  }
  if (!PROFILE_LIMITS.github.pattern.test(normalized.github)) {
    return { valid: false, error: 'GitHub URL must start with https://' };
  }

  return { valid: true, normalized };
}

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

async function testConnection() {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
    }
  }
}

void testConnection();
