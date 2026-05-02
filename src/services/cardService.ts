import { initialCardBalance, initialCardTransactions } from "../data/mockData";

let balance = { ...initialCardBalance };
let transactions = [...initialCardTransactions];

function delay() {
  return new Promise((resolve) => {
    window.setTimeout(resolve, 160);
  });
}

export async function getCardOverview() {
  await delay();
  return {
    balance: { ...balance },
    transactions: [...transactions].sort((a, b) => b.date.localeCompare(a.date)),
  };
}

export async function topUpCard(amount: number) {
  await delay();
  balance = {
    ...balance,
    amount: Number((balance.amount + amount).toFixed(2)),
    updatedAt: new Date().toISOString(),
  };
  transactions = [
    {
      id: `txn-${Date.now()}`,
      title: { tr: "Kart Yukleme", en: "Card Top-up" },
      location: { tr: "Mobil Odeme", en: "Mobile Payment" },
      amount,
      date: new Date().toISOString(),
      type: "topup",
    },
    ...transactions,
  ];
  return {
    balance: { ...balance },
    transactions: [...transactions],
  };
}

export const cardService = {
  getCardOverview,
  topUpCard,
};
