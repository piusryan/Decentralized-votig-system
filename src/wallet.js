import Web3 from "web3";

export const ensureLocalWallet = (web3, privateKey) => {
  const pk = privateKey.startsWith("0x") ? privateKey : `0x${privateKey}`;
  const acct = web3.eth.accounts.privateKeyToAccount(pk);
  web3.eth.accounts.wallet.clear();
  web3.eth.accounts.wallet.add(acct);
  web3.eth.defaultAccount = acct.address;
  return acct;
};

export const clearLocalWallet = (web3) => {
  try {
    web3.eth.accounts.wallet.clear();
    web3.eth.defaultAccount = undefined;
  } catch {}
};
