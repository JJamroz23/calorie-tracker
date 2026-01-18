import Stripe from "stripe";

export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2025-12-15.clover",
  typescript: true,
});

// Monthly subscription price in cents ($10.00)
export const SUBSCRIPTION_PRICE_CENTS = 1000;
