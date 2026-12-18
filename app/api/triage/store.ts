// Fictional demo data for "Northwind Goods", an online store that does not exist.
// The agent's tools read from here, so the demo never touches real customer data.

export const CUSTOMERS = [
  { id: "C-1042", name: "Priya Sharma", email: "priya@example.com", plan: "Pro", since: "2024-03-11" },
  { id: "C-2087", name: "Daniel Okafor", email: "daniel@example.com", plan: "Free", since: "2025-09-02" },
  { id: "C-3310", name: "Mei Lin", email: "mei@example.com", plan: "Pro", since: "2023-12-19" },
];

export const ORDERS: Record<string, { id: string; item: string; amount: number; status: string; date: string; charges: number }[]> = {
  "C-1042": [
    { id: "ORD-8812", item: "Wireless keyboard", amount: 2499, status: "delivered", date: "2026-12-02", charges: 2 },
    { id: "ORD-8650", item: "USB-C hub", amount: 1799, status: "delivered", date: "2026-11-14", charges: 1 },
  ],
  "C-2087": [{ id: "ORD-8901", item: "Laptop stand", amount: 1299, status: "in transit (delayed 6 days)", date: "2026-12-05", charges: 1 }],
  "C-3310": [{ id: "ORD-8777", item: "Noise-cancelling headphones", amount: 8999, status: "delivered", date: "2026-11-28", charges: 1 }],
};

export const HELP_DOCS = [
  {
    topic: "refunds",
    text: "Duplicate charges are always refunded in full within 3-5 business days. Other refunds: within 30 days of delivery for unused items. Refunds over ₹5,000 need billing-team approval.",
  },
  {
    topic: "shipping",
    text: "Standard delivery is 3-7 days. Orders delayed more than 5 days get a free-shipping credit on the next order. Customers can track orders from their account page.",
  },
  {
    topic: "account",
    text: "Password resets are self-serve from the login page. Account deletion and data requests must be handled by a human agent for identity verification.",
  },
  {
    topic: "warranty",
    text: "Electronics have a 1-year warranty. Faulty items are replaced after the customer shares a photo or video of the fault.",
  },
];

export const SAMPLE_TICKETS = [
  {
    label: "Double charge",
    text: "Hi, I'm Priya (priya@example.com). I was charged twice for my keyboard order this month!! Please fix this ASAP, I'm really annoyed.",
  },
  {
    label: "Late delivery",
    text: "Hello, my laptop stand still hasn't arrived and it's been over a week. My email is daniel@example.com. Where is it?",
  },
  {
    label: "Delete my account",
    text: "This is Mei, mei@example.com. Please delete my account and all my data. Thanks.",
  },
];
