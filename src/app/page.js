"use client";
import { CgChevronDown } from "react-icons/cg";
import React, { useEffect, useState, useReducer, useCallback } from "react";
import useWallet from "@/hooks/useWallet";  
import { LuClipboard } from "react-icons/lu";
import { toast, Toaster } from 'sonner';

// const initialWallatData = {
//   phrase: [],
//   accounts: [{
//     accNo: 0,
//     privateKey: '',
//     publicKey: ''
//   }]
// }

// const Reducer = (state, action) => {
//   switch (action.type) {
//     case "set":
//       return {
//         phrase: action.payload.phrase,
//         accounts: [{
//           accNo: 1,
//           privateKey: action.payload.privateKey,
//           publicKey: action.payload.publicKey,
//         }]
//       }
//     case "add":
//       return {...state, privateKey: newPrivateKey, publicKey, publicKey: newPublicKey}
//     case "delete":
//       return {...state, }
//   }
// }

const Home = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { createNewAccount, mnemonic, accounts } = useWallet();
  // const [state, dispatch] = useReducer(Reducer, initialWallatData);
  // const walletDataMemo = useCallback(useWallet(),[]);

  useEffect(()=> {
    console.log(mnemonic)
  },[])

  const handlePhrase = () => {
    setIsOpen((pv) => !pv);
    // console.log(mnemonic);
  };

  const handleCopy = (e,value) => {
    e.preventDefault();
    
    navigator.clipboard
      .writeText(value)
      .then(() => {
        // alert("phrase copied to clipboard..");
        toast('copied to clipboard');
      })
      .catch((err) => {
        alert(`failed to copy: ${err}`);
      });
  };

  return (
    <main className="h-screen w-screen bg-neutral-600 p-4">
      <div className="h-full p-4 bg-neutral-800 space-y-4 rounded-lg flex flex-col backdrop-blur-2xl">
        <div className="border border-neutral-900 rounded-md p-4">
          <h1 className="text-2xl">Krishna's </h1>
        </div>
        <div className="bg-neutral-900 rounded-md p-4 pb-0">
          <div className="flex justify-between items-center">
            <h1 className="text-xl font-medium">Secret Phrase</h1>
            <button onClick={(e)=>generatePhrase(e)} className="border border-neutral-600 text-neutral-200 rounded-md py-1 px-2 hover:bg-neutral-700">
              Generate Phrase
            </button>
          </div>
          <div className=" flex flex-col justify-center items-center transition duration-[1s] animation-bounce ease-in">
            {isOpen && (
              <button onClick={e=>(handleCopy(e,mnemonic))} className="mt-4 mb-1 border-neutral-500 border rounded-lg grid grid-cols-4 transition-all duration-1000">
                {mnemonic.split(" ").map((phrase, idx) => (
                  <div key={idx} className="p-4">
                    <p>{phrase}</p>
                  </div>
                ))}
              </button>
            )}
            <Toaster className="bg-neutral-600 text-neutral-900"/>
            {isOpen && <span className="flex items-center text-sm font-mono tracking-tight "><LuClipboard className='mr-2'/> Click on Phrase to copy.</span>}
            <button onClick={handlePhrase} className='flex items-center space-x-1'>
            <CgChevronDown
              className={`min-h-6 w-6 my-2 text-2xl transition ${isOpen ? "rotate-180" : ""}`}
              />
              {!isOpen ? <p>Show Phrase</p> : <p>Hide Phrase</p> }
            </button>
          </div>
        </div>
            <div className="h-full w-full p-4 rounded-lg bg-neutral-900 flex flex-col">
              <button className="font-medium border border-neutral-600 rounded-md px-2 py-1 self-end">Create New Account</button>
              <div className="py-4 rounded-lg grid grid-cols-3 overflow-y-auto">
                {accounts.map((item, idx)=> (
                  <div key={idx} className='h-[300px] w-[500px] p-4 space-y-4 flex flex-col justify-between bg-neutral-800 rounded-lg  overflow-y-auto'>
                    <h1 className="font-semibold">Account No: {item.account || item.account}</h1>
                    <div className="flex-col flex">
                    <label>Public Key</label>
                    <input onClick={e=>(handleCopy(e,e.target.value))} className="mt-2 px-1 py-1 border border-neutral-400 rounded-md text-sm focus:outline-0" readOnly type={'text'} value={item.publicKey}/>
                    </div>
                    <div className="flex-col flex">
                    <label>Private Key</label>
                    <input onClick={e=>(handleCopy(e,e.target.value))} className=" mt-2 px-1 py-1 border border-neutral-400 rounded-md text-sm focus:outline-0" readOnly type='password' value={item.privateKey}/>
                    </div>
                    {<span className="flex items-center text-sm font-mono tracking-tight "><LuClipboard className='mr-2'/> Click on Key to copy.</span>}
                  </div>
                ))}
              </div>
            </div>
      </div>
    </main>
  );
};

export default Home;
