import type Stripe from "stripe";
import { NextResponse } from "next/server";
import { getProductById } from "@/lib/catalog";
import { getSiteUrl } from "@/lib/site-url";
import { getStripe, type PaymentMethod } from "@/lib/stripe";
import { createClient } from "@/lib/supabase/server";

type CheckoutItem = {
  productId: string;
  quantity: number;
};

const FREE_SHIPPING_THRESHOLD = 150;

export async function POST(request: Request) {
  try {
    if (!process.env.STRIPE_SECRET_KEY) {
      return NextResponse.json(
        {
          error:
            "Payments are not configured yet. Add STRIPE_SECRET_KEY to .env.local.",
        },
        { status: 503 },
      );
    }

    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user?.email_confirmed_at) {
      return NextResponse.json(
        { error: "You must be signed in to checkout." },
        { status: 401 },
      );
    }

    const body = (await request.json()) as {
      items?: CheckoutItem[];
      paymentMethod?: PaymentMethod;
    };

    const items = body.items ?? [];
    const paymentMethod = body.paymentMethod ?? "card";

    if (items.length === 0) {
      return NextResponse.json({ error: "Your cart is empty." }, { status: 400 });
    }

    const lineItems: Stripe.Checkout.SessionCreateParams.LineItem[] = [];
    let subtotal = 0;

    for (const item of items) {
      if (!item.productId || item.quantity < 1 || item.quantity > 99) {
        return NextResponse.json({ error: "Invalid cart item." }, { status: 400 });
      }

      const product = getProductById(item.productId);
      if (!product) {
        return NextResponse.json(
          { error: `Product not found: ${item.productId}` },
          { status: 400 },
        );
      }

      subtotal += product.price * item.quantity;

      lineItems.push({
        quantity: item.quantity,
        price_data: {
          currency: "usd",
          unit_amount: Math.round(product.price * 100),
          product_data: {
            name: product.name,
            metadata: {
              product_id: product.id,
              category: product.category,
            },
          },
        },
      });
    }

    const shippingAmount =
      subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : Math.round(subtotal * 0.08 * 100);

    if (shippingAmount > 0) {
      lineItems.push({
        quantity: 1,
        price_data: {
          currency: "usd",
          unit_amount: shippingAmount,
          product_data: {
            name: "Standard shipping",
          },
        },
      });
    }

    const siteUrl = getSiteUrl();
    const stripe = getStripe();

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      customer_email: user.email ?? undefined,
      line_items: lineItems,
      payment_method_types: ["card"],
      metadata: {
        user_id: user.id,
        payment_method_preference: paymentMethod,
      },
      success_url: `${siteUrl}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${siteUrl}/checkout/cancel`,
    });

    if (!session.url) {
      return NextResponse.json(
        { error: "Could not start checkout session." },
        { status: 500 },
      );
    }

    return NextResponse.json({ url: session.url });
  } catch (error) {
    console.error("[checkout]", error);
    return NextResponse.json(
      { error: "Checkout failed. Please try again." },
      { status: 500 },
    );
  }
}
