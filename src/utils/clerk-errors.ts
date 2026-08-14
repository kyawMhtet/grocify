import { isClerkAPIResponseError } from "@clerk/expo";

export function errorCode(error: unknown): string | undefined {
  if (isClerkAPIResponseError(error)) return error.errors[0]?.code;
  return (error as { code?: string } | undefined)?.code;
}

export function errorMessage(error: unknown): string | undefined {
  if (isClerkAPIResponseError(error)) return error.errors[0]?.longMessage;
  return (error as { longMessage?: string } | undefined)?.longMessage;
}
