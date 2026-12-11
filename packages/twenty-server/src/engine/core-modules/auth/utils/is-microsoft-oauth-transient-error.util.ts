import { isString } from '@sniptt/guards';

export const isMicrosoftOAuthTransientError = (error: unknown): boolean => {
  // passport-oauth2 leaves message undefined when the provider sends no error_description
  if (!(error instanceof Error) || !isString(error.message)) {
    return false;
  }

  return error.message.includes('AADSTS650051');
};
