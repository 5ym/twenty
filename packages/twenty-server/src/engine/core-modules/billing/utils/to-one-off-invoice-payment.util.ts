/* @license Enterprise */

import type Stripe from 'stripe';

import { BillingCreditOneTimeTopUpStatus } from 'src/engine/core-modules/billing/enums/billing-credit-one-time-top-up-status.enum';
import { type OneOffInvoicePayment } from 'src/engine/core-modules/billing/types/one-off-invoice-payment.type';

export const toOneOffInvoicePayment = ({
  invoice,
  status,
}: {
  invoice: Stripe.Invoice;
  status: BillingCreditOneTimeTopUpStatus;
}): OneOffInvoicePayment => ({
  status,
  stripeInvoiceId: invoice.id,
  stripeInvoiceNumber: invoice.number,
  hostedInvoiceUrl:
    status === BillingCreditOneTimeTopUpStatus.REQUIRES_ACTION
      ? (invoice.hosted_invoice_url ?? null)
      : null,
});
