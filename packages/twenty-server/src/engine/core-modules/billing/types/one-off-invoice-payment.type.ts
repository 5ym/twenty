/* @license Enterprise */

import { type BillingCreditOneTimeTopUpStatus } from 'src/engine/core-modules/billing/enums/billing-credit-one-time-top-up-status.enum';

export type OneOffInvoicePayment = {
  status: BillingCreditOneTimeTopUpStatus;
  stripeInvoiceId: string;
  stripeInvoiceNumber: string | null;
  hostedInvoiceUrl: string | null;
};
