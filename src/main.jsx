import React from "react";
import { createRoot } from "react-dom/client";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react";
import { App } from "./App.jsx";
import { CheckoutPage } from "./CheckoutPage.jsx";
import { PaymentStatusPage } from "./PaymentStatusPage.jsx";
import { initMetaPixel } from "./metaPixel.js";
import { isBclPreview } from "./bclPreviewMode.js";
import "./styles.css";
import "./checkout.css";

const isCheckout = window.location.pathname.replace(/\/$/, '') === '/checkout';
const isPaymentStatus = !isBclPreview && window.location.pathname.replace(/\/$/, '') === '/payment-status';

if (!isBclPreview) initMetaPixel();

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    {isPaymentStatus ? <PaymentStatusPage /> : isCheckout ? <CheckoutPage /> : <App />}
    {!isBclPreview && <Analytics />}
    {!isBclPreview && <SpeedInsights />}
  </React.StrictMode>,
);
