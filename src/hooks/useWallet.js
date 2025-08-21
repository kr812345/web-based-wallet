import { get_wallet_details } from "@/server/wallet_details";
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

export const get_wallet_detail = (address) => {
  const [tokenBalances, setTokenBalances] = useState([]);  
  
  useEffect(()=> {
    const address_ = address.toString('hex');
    const details = get_wallet_details(address_);
    
    setTokenBalances(prev => [...prev, details.tokenBalances])
    console.log(address, tokenBalances);
  },[])

  return {
    address, 
    tokenBalances,
  }

  }

export default useWallet;