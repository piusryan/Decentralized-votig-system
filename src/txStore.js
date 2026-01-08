const KEY = "dva_txs";

export const addTx = (tx) => {
  try {
    const list = JSON.parse(localStorage.getItem(KEY) || "[]");
    list.push(tx);
    localStorage.setItem(KEY, JSON.stringify(list));
  } catch {}
};

export const getTxs = () => {
  try {
    return JSON.parse(localStorage.getItem(KEY) || "[]");
  } catch {
    return [];
  }
};

export const clearTxs = () => {
  try {
    localStorage.removeItem(KEY);
  } catch {}
};
