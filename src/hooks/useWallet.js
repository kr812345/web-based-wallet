import { generateMnemonicAndRoot, deriveAccount } from "../server/Wallet";
import { useState, useEffect } from 'react';

const useWallet = () => {
  const [mnemonic, setMnemonic] = useState('');
  const [rootNode, setRootNode] = useState();
  const [accounts, setAccounts] = useState([]);

  useEffect(()=>{
    async function initWallet() { 
      const { rootNode, mnemonic } = await generateMnemonicAndRoot();
      console.log(rootNode, mnemonic);
      setMnemonic(mnemonic);
      setRootNode(rootNode);
      
      const firstAccount = deriveAccount(rootNode, 0);  
      setAccounts({firstAccount});
    }
  },[]);
  
  const createNewAccount = () => {
    if (!rootNode) return;
    const newAccount = deriveAccount(rootNode, accounts.length);
    setAccounts(prev=>{[ ...prev, newAccount ]});
  }

  return {
    mnemonic,
    accounts,
    createNewAccount,
  }
}

export default useWallet;