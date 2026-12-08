/* @license Enterprise */

import { isDefined } from 'twenty-shared/utils';

import { type BillingSubscriptionEntity } from 'src/engine/core-modules/billing/entities/billing-subscription.entity';
import { SubscriptionStatus } from 'src/engine/core-modules/billing/enums/billing-subscription-status.enum';
import { isSendInvoiceSubscription } from 'src/engine/core-modules/billing/utils/is-send-invoice-subscription.util';

export const isCreditOneTimeTopUpAllowedForSubscription = (
  subscription: Pick<
    BillingSubscriptionEntity,
    'status' | 'cancelAt' | 'cancelAtPeriodEnd' | 'collectionMethod'
  >,
): boolean =>
  subscription.status === SubscriptionStatus.Active &&
  !subscription.cancelAtPeriodEnd &&
  !isDefined(subscription.cancelAt) &&
  !isSendInvoiceSubscription(subscription);
