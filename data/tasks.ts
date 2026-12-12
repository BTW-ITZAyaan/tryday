export interface Task {
  id: string;
  field: "coding" | "finance" | "marketing";
  title: string;
  company: {
    name: string;
    logo?: string;
    industry: string;
  };
  manager: {
    name: string;
    role: string;
    timeAgo: string;
  };
  brief: string;
  starterWork: {
    fileName: string;
    language: string;
    initialContent: string;
  };
  twist: {
    triggerAfterFirstSubmit: boolean;
    message: string;
    hint: string;
  };
  evaluationCriteria: {
    requiredKeywords: string[];
    twistKeywords: string[];
    passScore: number;
    feedbackTemplate: string;
  };
}

export const TASKS: Record<string, Task> = {
  "coding-checkout-bug": {
    id: "coding-checkout-bug",
    field: "coding",
    title: "Fix the Broken Mobile Checkout",
    company: {
      name: "QuickStore",
      industry: "E-Commerce & Retail",
    },
    manager: {
      name: "Alex",
      role: "Engineering Lead",
      timeAgo: "15m ago",
    },
    brief:
      "Customers are reporting that applying coupon codes on mobile causes the checkout subtotal to turn into NaN or fail. Take a look at the calculateTotal function, fix the bug so all active coupons apply properly, and add a note explaining what happened.",
    starterWork: {
      fileName: "cart.js",
      language: "JavaScript",
      initialContent: `function calculateTotal(items, discountCode) {
  let subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  if (discountCode) {
    // BUG 1: Coupon casing is unpredictable
    // BUG 2: Check if coupon actually exists in the active registry
    let percent = activeCoupons[discountCode].percentage;
    subtotal = subtotal - (subtotal * percent);
  }

  // BUG 3: Does not handle items with quantity <= 0 correctly
  return subtotal;
}`,
    },
    twist: {
      triggerAfterFirstSubmit: true,
      message:
        "Support just escalated another issue: some products in user carts have quantity = 0 or negative quantities, which throws off inventory. Make sure your subtotal filters out non-positive quantities too!",
      hint: "Add a condition inside your reduce function to check for item.quantity > 0.",
    },
    evaluationCriteria: {
      requiredKeywords: ["toUpperCase", "percentage"],
      twistKeywords: ["quantity", "> 0"],
      passScore: 92,
      feedbackTemplate:
        "Clean logic and robust edge-case handling. Handled case sensitivity and zero-quantity items without breaking production checkout.",
    },
  },

  "finance-reconcile-invoice": {
    id: "finance-reconcile-invoice",
    field: "finance",
    title: "Supplier Invoice Discrepancy",
    company: {
      name: "Apex Logistics",
      industry: "Supply Chain & Logistics",
    },
    manager: {
      name: "Rohan",
      role: "Senior Finance Controller",
      timeAgo: "25m ago",
    },
    brief:
      "Our paper vendor sent an invoice for ₹42,500, but our warehouse received only 80 units instead of 100. Find the discrepancy in the ledger table below, calculate the corrected balance, and explain how to inform the supplier politely.",
    starterWork: {
      fileName: "ledger_reconcile.txt",
      language: "Text / Ledger",
      initialContent: `PO #1092 - Vendor: Metro Supplies
PO Ordered: 100 units @ ₹425/unit = ₹42,500
Goods Received Note (GRN): 80 units verified by warehouse.
Billed by Vendor: ₹42,500

Your Task:
1. What is the actual payable amount?
2. How much should we withhold?
3. Draft a 2-line polite email to vendor accounts.`,
    },
    twist: {
      triggerAfterFirstSubmit: true,
      message:
        "Update from Rohan: The vendor claims they already gave an 8% prompt payment discount on the invoice total. Factor in that 8% discount to the corrected 80 units amount!",
      hint: "Calculate (80 * 425) - 8% discount.",
    },
    evaluationCriteria: {
      requiredKeywords: ["34000", "8500", "31280"],
      twistKeywords: ["discount", "31280"],
      passScore: 95,
      feedbackTemplate:
        "Outstanding financial diligence. Spot-on discrepancy identification and professional supplier correspondence.",
    },
  },

  "marketing-budget-reallocation": {
    id: "marketing-budget-reallocation",
    field: "marketing",
    title: "Reallocate ₹10,000 Ad Budget",
    company: {
      name: "GlowAura Skincare",
      industry: "Direct-to-Consumer Beauty",
    },
    manager: {
      name: "Sneha",
      role: "Growth Marketing Lead",
      timeAgo: "1h ago",
    },
    brief:
      "We allocated ₹10,000 across Meta Ads and Google Search, but sales dropped 15% this week. Review our campaign CTR and conversion stats below. Recommend where to shift ₹5,000 to maximize conversions by Friday.",
    starterWork: {
      fileName: "campaign_stats.csv",
      language: "Data / CSV",
      initialContent: `Channel,Spend,Clicks,CTR,Conversions,CPA
Meta Retargeting,₹3,000,420,3.2%,28,₹107
Meta Cold Broad,₹4,000,210,0.8%,8,₹500
Google Search (Brand),₹3,000,650,8.4%,52,₹57

Question:
Which channel is burning cash, and where should we move ₹5,000?`,
    },
    twist: {
      triggerAfterFirstSubmit: true,
      message:
        "Sneha here: Google CPCs just surged by 40% due to a rival bidding on our brand name. How does that change your reallocation strategy?",
      hint: "Consider moving spend towards Meta Retargeting instead of solely Google Brand Search.",
    },
    evaluationCriteria: {
      requiredKeywords: ["Meta Retargeting", "Cold Broad", "CPA"],
      twistKeywords: ["Retargeting", "Google"],
      passScore: 90,
      feedbackTemplate:
        "Strong understanding of unit economics (CPA and CTR). Great tactical flexibility when rival bidding disrupted the landscape.",
    },
  },
};
