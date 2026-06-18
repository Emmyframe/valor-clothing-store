import Stripe from "stripe";

export function getStripe() {
  const secretKey = process.env.STRIPE_SECRET_KEY;
  if (!secretKey) {
    throw new Error("STRIPE_SECRET_KEY is not configured.");
  }

  return new Stripe(secretKey);
}

export function isStripeConfigured() {
  return Boolean(
    process.env.STRIPE_SECRET_KEY &&
      process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY,
  );
}

export type PaymentMethod = "card" | "apple_pay" | "google_pay";

export const PAYMENT_METHODS: {
  id: PaymentMethod;
  label: string;
  description: string;
}[] = [
  {
    id: "card",
    label: "Credit / Debit Card",
    description: "Visa, Mastercard, Amex, and more",
  },
  {
    id: "apple_pay",
    label: "Apple Pay",
    description: "Pay quickly with Apple Wallet",
  },
  {
    id: "google_pay",
    label: "Google Pay",
    description: "Pay with your Google account",
  },
];
