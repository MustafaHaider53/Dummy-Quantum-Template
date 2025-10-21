import apiInvoker from "@/lib/apiInvoker";
import { END_POINT } from "@/lib/apiURL";

export interface Price {
  id: string;
  object: "price";
  active: boolean;
  billing_scheme: string;
  created: number;
  currency: string;
  custom_unit_amount: number | null;
  livemode: boolean;
  lookup_key: string | null;
  metadata: Record<string, string>;
  nickname: string | null;
  product: Product;
  recurring: Recurring;
  tax_behavior: string;
  tiers_mode: string | null;
  transform_quantity: string | null;
  type: "recurring" | "one_time";
  unit_amount: number;
  unit_amount_decimal: string;
  button_label?: string; // ✅ Added field from API
}

export interface Product {
  id: string;
  object: "product";
  active: boolean;
  attributes: any[];
  created: number;
  default_price: string;
  description: string | null;
  images: string[];
  livemode: boolean;
  marketing_features: any[];
  metadata: Record<string, string>;
  name: string;
  package_dimensions: any | null;
  shippable: boolean | null;
  statement_descriptor: string | null;
  tax_code: string | null;
  type: string;
  unit_label: string | null;
  updated: number;
  url: string | null;
}

export interface Recurring {
  interval: "day" | "week" | "month" | "year";
  interval_count: number;
  meter: string | null;
  trial_period_days: number | null;
  usage_type: string;
}
export interface PlansResponse {
  message: string;
  publishable_key: string;
  prices: Price[];
}

export const getPlansService = () => {
  return apiInvoker<PlansResponse>(END_POINT.user.payments.getPlans, "GET");
};

export interface SetupCardResponse {
  client_secret: string;
}

export const setupCardService = () => {
  return apiInvoker<SetupCardResponse>(
    END_POINT.user.payments.setupCard,
    "POST"
  );
};

export interface SubscriptionPayload {
  price_id?: string;
  payment_method?: string;
  cancel?: boolean;
}

export interface CreateSubscriptionResponse {
  message: string[];
  subscription: {
    id: string;
    object: "subscription";
    application: string | null;
    application_fee_percent: number | null;
    automatic_tax: {
      disabled_reason: string | null;
      enabled: boolean;
      liability: string | null;
    };
    billing_cycle_anchor: number;
    billing_cycle_anchor_config: any | null;
    billing_mode: {
      type: string;
    };
    billing_thresholds: any | null;
    cancel_at: number | null;
    cancel_at_period_end: boolean;
    canceled_at: number | null;
    cancellation_details: {
      comment: string | null;
      feedback: string | null;
      reason: string | null;
    };
    collection_method: "charge_automatically" | "send_invoice";
    created: number;
    currency: string;
    customer: string;
    days_until_due: number | null;
    default_payment_method: string | null;
    default_source: string | null;
    default_tax_rates: any[];
    description: string | null;
    discounts: any[];
    ended_at: number | null;
    invoice_settings: {
      account_tax_ids: string[] | null;
      issuer: {
        type: string;
      };
    };
    items: {
      object: "list";
      data: {
        id: string;
        object: "subscription_item";
        billing_thresholds: any | null;
        created: number;
        current_period_end: number;
        current_period_start: number;
        discounts: any[];
        metadata: Record<string, any>;
        plan: {
          id: string;
          object: "plan";
          active: boolean;
          amount: number;
          amount_decimal: string;
          billing_scheme: string;
          created: number;
          currency: string;
          interval: string;
          interval_count: number;
          livemode: boolean;
          metadata: Record<string, any>;
          product: string;
          usage_type: string;
          nickname: string | null;
          tiers_mode: string | null;
          trial_period_days: number | null;
          transform_usage: any | null;
          meter: any | null;
        };
        price: {
          id: string;
          object: "price";
          active: boolean;
          billing_scheme: string;
          created: number;
          currency: string;
          livemode: boolean;
          metadata: Record<string, any>;
          nickname: string | null;
          product: string;
          recurring: {
            interval: string;
            interval_count: number;
            trial_period_days: number | null;
            usage_type: string;
            meter: any | null;
          };
          tax_behavior: string;
          tiers_mode: string | null;
          type: string;
          unit_amount: number;
          unit_amount_decimal: string;
          custom_unit_amount: any | null;
          transform_quantity: any | null;
          lookup_key: string | null;
        };
        quantity: number;
        subscription: string;
        tax_rates: any[];
      }[];
      has_more: boolean;
      total_count: number;
      url: string;
    };
    latest_invoice: {
      id: string;
      object: "invoice";
      account_country: string;
      account_name: string;
      account_tax_ids: string[] | null;
      amount_due: number;
      amount_overpaid: number;
      amount_paid: number;
      amount_remaining: number;
      amount_shipping: number;
      attempted: boolean;
      attempt_count: number;
      auto_advance: boolean;
      automatic_tax: {
        disabled_reason: string | null;
        enabled: boolean;
        liability: string | null;
        provider: string | null;
        status: string | null;
      };
      billing_reason: string;
      collection_method: string;
      created: number;
      currency: string;
      customer: string;
      customer_address: string | null;
      customer_email: string | null;
      customer_name: string | null;
      customer_phone: string | null;
      customer_shipping: string | null;
      customer_tax_exempt: string;
      customer_tax_ids: any[];
      discounts: any[];
      due_date: number | null;
      effective_at: number;
      ending_balance: number;
      hosted_invoice_url: string;
      invoice_pdf: string;
      lines: {
        object: "list";
        data: {
          id: string;
          object: "line_item";
          amount: number;
          currency: string;
          description: string;
          discountable: boolean;
          discounts: any[];
          invoice: string;
          livemode: boolean;
          metadata: Record<string, any>;
          period: {
            start: number;
            end: number;
          };
          quantity: number;
          taxes: any[];
          pricing: {
            type: string;
            price_details: {
              price: string;
              product: string;
            };
            unit_amount_decimal: string;
          };
          parent: {
            type: string;
            subscription_item_details?: {
              subscription: string;
              subscription_item: string;
              invoice_item: string | null;
              proration: boolean;
              proration_details: {
                credited_items: any | null;
              };
            };
          };
        }[];
        has_more: boolean;
        total_count: number;
        url: string;
      };
      livemode: boolean;
      metadata: Record<string, any>;
      number: string;
      paid: boolean;
      status: "paid" | "open" | "draft" | "uncollectible" | "void";
      subtotal: number;
      total: number;
    };
    livemode: boolean;
    metadata: Record<string, any>;
    plan: {
      id: string;
      object: "plan";
      active: boolean;
      amount: number;
      amount_decimal: string;
      billing_scheme: string;
      created: number;
      currency: string;
      interval: string;
      interval_count: number;
      livemode: boolean;
      metadata: Record<string, any>;
      product: string;
      usage_type: string;
      nickname: string | null;
      tiers_mode: string | null;
      trial_period_days: number | null;
      transform_usage: any | null;
      meter: any | null;
    };
    quantity: number;
    schedule: string | null;
    start_date: number;
    status: string;
    trial_start: number | null;
    trial_end: number | null;
    test_clock: any | null;
    transfer_data: any | null;
    pause_collection: any | null;
    pending_invoice_item_interval: any | null;
    pending_update: any | null;
    pending_setup_intent: any | null;
    next_pending_invoice_item_invoice: any | null;
    payment_settings: {
      payment_method_options: any | null;
      payment_method_types: any | null;
      save_default_payment_method: string;
    };
    trial_settings: {
      end_behavior: {
        missing_payment_method: string;
      };
    };
    on_behalf_of: string | null;
  };
}

export const createSubscriptionService = (payload: SubscriptionPayload) => {
  return apiInvoker<CreateSubscriptionResponse>(
    END_POINT.user.payments.subscription,
    "POST",
    payload
  );
};

// Price / Plan object
interface StripePlan {
  id: string;
  object: "plan" | "price";
  active: boolean;
  amount: number;
  amount_decimal: string;
  billing_scheme: string;
  created: number;
  currency: string;
  interval: string;
  interval_count: number;
  livemode: boolean;
  metadata: Record<string, any>;
  meter: string | null;
  nickname: string | null;
  product: string;
  tiers_mode: string | null;
  transform_usage: any | null;
  trial_period_days: number | null;
  usage_type: string;
  // extra fields for "price"
  custom_unit_amount?: number | null;
  lookup_key?: string | null;
  recurring?: {
    interval: string;
    interval_count: number;
    meter: string | null;
    trial_period_days: number | null;
    usage_type: string;
  };
  tax_behavior?: string;
  transform_quantity?: any | null;
  type?: string;
  unit_amount?: number;
  unit_amount_decimal?: string;
}

// Subscription Item
interface StripeSubscriptionItem {
  id: string;
  object: "subscription_item";
  billing_thresholds: any | null;
  created: number;
  current_period_end: number;
  current_period_start: number;
  discounts: any[];
  metadata: Record<string, any>;
  plan: StripePlan;
  price: StripePlan;
  quantity: number;
  subscription: string;
  tax_rates: any[];
}

// Subscription
export interface StripeSubscription {
  message?: string;
  id: string;
  object: "subscription";
  application: string | null;
  application_fee_percent: number | null;
  automatic_tax: {
    disabled_reason: string | null;
    enabled: boolean;
    liability: any | null;
  };
  billing_cycle_anchor: number;
  billing_cycle_anchor_config: any | null;
  billing_mode: {
    type: string;
  };
  billing_thresholds: any | null;
  cancel_at: number | null;
  cancel_at_period_end: boolean;
  canceled_at: number | null;
  cancellation_details: {
    comment: string | null;
    feedback: string | null;
    reason: string | null;
  };
  collection_method: string;
  created: number;
  currency: string;
  customer: string;
  days_until_due: number | null;
  default_payment_method: string | null;
  default_source: string | null;
  default_tax_rates: any[];
  description: string | null;
  discounts: any[];
  ended_at: number | null;
  invoice_settings: {
    account_tax_ids: any | null;
    issuer: {
      type: string;
    };
  };
  items: {
    object: "list";
    data: StripeSubscriptionItem[];
    has_more: boolean;
    total_count: number;
    url: string;
  };
  latest_invoice: string;
  livemode: boolean;
  metadata: Record<string, any>;
  next_pending_invoice_item_invoice: string | null;
  on_behalf_of: string | null;
  pause_collection: any | null;
  payment_settings: {
    payment_method_options: any | null;
    payment_method_types: any | null;
    save_default_payment_method: string;
  };
  pending_invoice_item_interval: any | null;
  pending_setup_intent: string | null;
  pending_update: any | null;
  plan: StripePlan;
  quantity: number;
  schedule: string | null;
  start_date: number;
  status: string;
  test_clock: any | null;
  transfer_data: any | null;
  trial_end: number | null;
  trial_settings: {
    end_behavior: {
      missing_payment_method: string;
    };
  };
  trial_start: number | null;
}

export const getSubscriptionService = () => {
  return apiInvoker<StripeSubscription>(
    END_POINT.user.payments.subscription,
    "GET"
  );
};
export interface previewSubscriptionPayload {
  price_id: string;
  code?: string;
}

export interface StripeInvoice {
  message?: string;
  id: string;
  object: "invoice";
  account_country: string | null;
  account_name: string | null;
  account_tax_ids: string[] | null;
  amount_due: number;
  amount_overpaid: number;
  amount_paid: number;
  amount_remaining: number;
  amount_shipping: number;
  application: string | null;
  attempt_count: number;
  attempted: boolean;
  auto_advance: boolean;
  automatic_tax: {
    disabled_reason: string | null;
    enabled: boolean;
    liability: string | null;
    provider: string | null;
    status: string | null;
  };
  automatically_finalizes_at: number | null;
  billing_reason: string;
  collection_method: string;
  created: number;
  currency: string;
  custom_fields: null | any;
  customer: string;
  customer_address: string | null;
  customer_email: string | null;
  customer_name: string | null;
  customer_phone: string | null;
  customer_shipping: string | null;
  customer_tax_exempt: "none" | "exempt" | "reverse" | string;
  customer_tax_ids: string[];
  default_payment_method: string | null;
  default_source: string | null;
  default_tax_rates: string[];
  description: string | null;
  discounts: any[];
  due_date: number | null;
  effective_at: number | null;
  ending_balance: number;
  footer: string | null;
  from_invoice: string | null;
  hosted_invoice_url: string | null;
  invoice_pdf: string | null;
  issuer: {
    type: string;
  };
  last_finalization_error: string | null;
  latest_revision: string | null;
  lines: {
    object: "list";
    data: InvoiceLineItem[];
    has_more: boolean;
    total_count: number;
    url: string;
  };
  livemode: boolean;
  metadata: Record<string, string>;
  next_payment_attempt: number | null;
  number: string | null;
  on_behalf_of: string | null;
  parent: {
    type: string;
    quote_details: any | null;
    subscription_details: {
      metadata: Record<string, string>;
      subscription: string;
    } | null;
  };
  payment_settings: {
    default_mandate: string | null;
    payment_method_options: any | null;
    payment_method_types: string[] | null;
  };
  period_end: number;
  period_start: number;
  post_payment_credit_notes_amount: number;
  pre_payment_credit_notes_amount: number;
  receipt_number: string | null;
  rendering: any | null;
  shipping_cost: any | null;
  shipping_details: any | null;
  starting_balance: number;
  statement_descriptor: string | null;
  status: "draft" | "open" | "paid" | "uncollectible" | "void";
  status_transitions: {
    finalized_at: number | null;
    marked_uncollectible_at: number | null;
    paid_at: number | null;
    voided_at: number | null;
  };
  subtotal: number;
  subtotal_excluding_tax: number;
  test_clock: string | null;
  total: number;
  total_discount_amounts: any[];
  total_excluding_tax: number;
  total_pretax_credit_amounts: any[];
  total_taxes: any[];
  webhooks_delivered_at: number | null;
}

export interface InvoiceLineItem {
  id: string;
  object: "line_item";
  amount: number;
  currency: string;
  description: string;
  discount_amounts: any[];
  discountable: boolean;
  discounts: any[];
  invoice: string;
  livemode: boolean;
  metadata: Record<string, string>;
  parent: {
    type: string;
    invoice_item_details: any | null;
    subscription_item_details: {
      invoice_item: string | null;
      proration: boolean;
      proration_details: {
        credited_items: any | null;
      };
      subscription: string;
      subscription_item: string;
    } | null;
  };
  period: {
    end: number;
    start: number;
  };
  pretax_credit_amounts: any[];
  pricing: {
    type: string;
    price_details: {
      price: string;
      product: string;
    };
    unit_amount_decimal: string;
  };
  quantity: number;
  taxes: any[];
}

export const previewSubscriptionService = (
  payload: previewSubscriptionPayload
) => {
  return apiInvoker<StripeInvoice>(
    END_POINT.user.payments.previewSubscription,
    "PATCH",
    payload
  );
};
