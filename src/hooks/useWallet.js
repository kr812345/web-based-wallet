import { generateMnemonicAndRoot, deriveAccount } from "../server/Wallet";
import { useState, useEffect } from 'react';

const useWallet = () => {
  const [mnemonic, setMnemonic] = useState('');
  const [rootNode, setRootNode] = useState();
  const [accounts, setAccounts] = useState([]);

  useEffect(()=>{
    async function initWallet() { 
      const { rootnode, mnemonic } = await generateMnemonicAndRoot();
      console.log(rootnode, mnemonic, accounts);
      setMnemonic(mnemonic);
      setRootNode(rootnode);
      
      const firstAccount = deriveAccount(rootnode, 0);  
      setAccounts(prev => [ ...prev, firstAccount]);
    }
    initWallet()
  },[]);
  
  const createNewAccount = () => {
    if (!rootNode) return;
    const newAccount = deriveAccount(rootNode, accounts.length);
    setAccounts(prev => [ ...prev, newAccount]);
  }

  return {
    mnemonic,
    accounts,
    createNewAccount,
  }
}

export default useWallet;