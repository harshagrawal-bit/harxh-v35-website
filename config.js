// ============================================================
//  EDIT THIS FILE ONLY. Every page reads its links and contact
//  details from here. Leave a value "" to hide that button.
// ============================================================
window.SITE = {
  botName: "Harxh's V35 / V37",
  // WhatsApp number for chats: country code + number, digits only (e.g. "919876543210")
  whatsappNumber: "919767429262",
  // WhatsApp Community invite link (https://chat.whatsapp.com/...)
  whatsappCommunity: "",
  // Telegram channel link (https://t.me/...)
  telegram: "https://t.me/harxh_fut",
  // Private buyers-only group (WhatsApp or Telegram invite link). Shown ONLY on thanks.html,
  // the page Razorpay sends people to after they pay. Turn on "approve new members" for it.
  buyersGroup: "",
  // The bot file buyers download on thanks.html. Must be the LICENSED sale build (it won't trade without a key).
  // Empty = no download on the site: buyers message us on WhatsApp and we send the bot file there.
  botFile: "",
  // Razorpay payment link or page (https://rzp.io/... or https://pages.razorpay.com/...).
  // Empty = the Buy button opens WhatsApp instead. "razorpay" is the V35 (gold) link, "razorpayV37" the V37 (BTC) link.
  razorpay: "",
  razorpayV37: "",
  // Public live-account tracking page (Myfxbook / FXBlue). Empty = hidden.
  liveTracking: "",

  email: "harshagrawal.9494@gmail.com",
  ownerName: "Harsh Agrawal",
  address: "Pune, Maharashtra",
  city: "Pune",        // used for "courts at ... have jurisdiction" in the terms
  gstin: "",              // e.g. "27ABCDE1234F1Z5" (shown in the footer when filled)
  price: "12,000",

  // Your long continuous V35 test (e.g. 3 years). Hidden while "years" is empty.
  // Copy the numbers from your MT5 report (Strategy Tester > right-click > Save as Report).
  // Use ₹ on a ₹60,000 cent account, and include stop-outs so the page stays honest.
  longTest: {
    label: "3-year continuous test",
    title: "Tested continuously on 3 years of real tick data",
    note: "MetaTrader 5, real ticks with real spreads and commission, one account from start to end.",
    years: [
      // { year: "2023", result: "+₹00,000", detail: "no stop-out" },
      // { year: "2024", result: "+₹00,000", detail: "..." },
      // { year: "2025", result: "+₹00,000", detail: "..." },
    ]
  },
  lastUpdated: "8 December 2026"
};
