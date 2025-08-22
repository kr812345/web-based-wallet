"use client";
import React, { useEffect, useState, useReducer, useCallback } from "react";
import useWallet, { get_wallet_detail } from "@/hooks/useWallet";
import { CgChevronDown } from "react-icons/cg";
import { LuClipboard } from "react-icons/lu";
import { toast, Toaster } from "sonner";
import { easeInOut, motion, AnimatePresence } from "motion/react";

const Home = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [_address, setAddress] = useState('');
  const { createNewAccount, mnemonic, accounts } = useWallet();
  console.log('first')
  const { address, tokenBalances } = get_wallet_detail(_address);
  
  useEffect(() => {
    console.log(mnemonic);
    setAddress('0xd8dA6BF26964aF9D7eEd9e03E53415D37aA96045');
  }, []);

  const handlePhrase = () => {
    setIsOpen((pv) => !pv);
  };

  const handleCreateNewAccount = (e) => {
    e.preventDefault();
    console.log('creating new acc..')
    createNewAccount();
  }

  const handleCopy = (e, value, text) => {
    e.preventDefault();

    navigator.clipboard
      .writeText(value)
      .then(() => {
        // alert("phrase copied to clipboard..");
        toast(`${text} copied to clipboard`);
      })
      .catch((err) => {
        alert(`failed to copy: ${err}`);
      });
  };

  if (accounts.length < 1) {
    return (
      <main className="h-screen w-screen bg-neutral-600 p-4 flex items-center justify-center transition-all">
        <div className="h-25 w-25 rounded-full border-4 border-dashed border-neutral-400 text-neutral-200 flex items-center justify-center">
          Loading...
        </div>
      </main>
    )
  }

  const transition = {
    duration: 0.3,
    ease: easeInOut,
  }

  return (
    <main className="h-screen w-screen bg-neutral-600 p-4 overflow-clip">
      <div className="h-full p-4 bg-neutral-800 space-y-4 rounded-lg flex flex-col backdrop-blur-2xl">
        <div className="border border-neutral-900 rounded-md p-4">
          <h1 className="text-2xl">Krishna's Wallet</h1>
          <p className="font-light text-neutral-500">a basic web3 wallet created at harkirat bhaiya's 100xDevs cohort 3. </p>
        </div>
        <div className="bg-neutral-900 rounded-md p-4 pb-0">
          <div className="flex justify-between items-center">
            <h1 className="text-xl font-medium">Secret Phrase</h1>
            </div>
            <AnimatePresence>
              <motion.div 
                initial={{ opacity: 0}}
                animate={{ opacity: 1}}
                exit={{ opacity: 0}}
                className=" flex flex-col justify-center items-center">
                {isOpen && (
                  <motion.button
                  // initial={{ opacity: 0, height: 0}}
                  // animate={{ opacity: 1, height: '150px' }}
                  // exit={{ opacity: 0, height: '0'}}
                  // transition={transition}
                    onClick={(e) => handleCopy(e, mnemonic, 'Phrase')}
                    className="mt-4 mb-1 border-neutral-500 border rounded-lg grid grid-cols-4 transition-all duration-1000"
                  >
                    {mnemonic.split(" ").map((phrase, idx) => (
                      <div key={idx} className="p-4">
                        <p>{phrase}</p>
                      </div>
                    ))}
                  </motion.button>
                )}
                <Toaster className="bg-neutral-600 text-neutral-900" />
                {isOpen && (
                  <span className="flex items-center text-sm font-mono tracking-tight ">
                    <LuClipboard className="mr-2" /> Click on Phrase to copy.
                  </span>
                )}
                <button
                  onClick={handlePhrase}
                  className="flex items-center space-x-1"
                  >
                  <CgChevronDown
                    className={`min-h-6 w-6 my-2 text-2xl transition ${
                      isOpen ? "rotate-180" : ""
                      }`}
                      />
                  {!isOpen ? <p>Show Phrase</p> : <p>Hide Phrase</p>}
                </button>
              </motion.div>
            </AnimatePresence>
        </div>
        <div className="h-full w-full p-4 rounded-lg bg-neutral-900 flex flex-col overflow-hidden">
          <button onClick={(e)=>handleCreateNewAccount(e)} className="font-medium border border-neutral-600 rounded-md px-2 py-1 self-end">
            Create New Account
          </button>
          <div className="h- my-4 space-y-4 rounded-lg grid grid-cols-3 not-md:grid-cols-2  overflow-y-scroll overflow-hidden">
            {accounts.map((acc, idx) => (
              <div
                key={idx}
                className="h-[300px] mx-2 p-4 space-y-0 flex flex-col justify-between bg-neutral-800 rounded-lg  overflow-y-hidden"
              >
                <div className="flex justify-between">
                <h1 className="font-semibold">
                  Account No: {acc?.account}
                </h1>
                <div className="flex-col text-xl items-end flex">
                  <label className="">Balance</label>
                  <span
                    className="text-[24px] "
                  >{ 0.000}</span>
                </div>
                </div>
                <div className="flex-col flex">
                  <label>Address</label>
                  <input
                    onClick={(e) => handleCopy(e, e.target.value, 'Address')}
                    className="mt-2 px-1 py-1 border border-neutral-400 rounded-md text-sm focus:outline-0"
                    readOnly
                    type={"text"}
                    value={acc?.address}
                  />
                </div>
                <div className="flex-col flex">
                  <label>Private Key</label>
                  <input
                    // onClick={(e) => handleCopy(e, e.target.value)}
                    className=" mt-2 px-1 py-1 border border-neutral-400 rounded-md text-sm focus:outline-0"
                    readOnly
                    type="password"
                    value={acc?.privateKey}
                  />
                </div>
                {
                  <span className="flex items-center text-sm font-mono tracking-tight ">
                    <LuClipboard className="mr-2" /> Click on Address to copy.
                  </span>
                }
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
};

export default Home;
