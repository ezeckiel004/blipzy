/**
 * Shape of the errors that the app throws or receives: API helpers put the
 * server message on `message`, Next.js puts a `digest` on redirect errors and
 * the plan guard adds `isPlanRestricted` / `currentPlan`.
 */
export interface CaughtError {
  message?: string;
  name?: string;
  digest?: string;
  isPlanRestricted?: boolean;
  currentPlan?: string;
  requiresVerification?: boolean;
  email?: string;
}

/** Narrow an `unknown` thrown value to the fields the UI reads. */
export function asCaughtError(error: unknown): CaughtError {
  if (error && typeof error === "object") {
    return error as CaughtError;
  }
  if (typeof error === "string") {
    return { message: error };
  }
  return {};
}
