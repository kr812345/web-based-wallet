import * as ethers from "ethers";
import * as bip39 from 'bip39';
import * as bip32 from 'bip32';
import * as ecc from 'tiny-secp256k1';


export const generateMnemonicAndRoot = async () => {
    const mnemonic = bip39.generateMnemonic();
    const seed = await bip39.mnemonicToSeed(mnemonic);
    const rootnode = bip32.BIP32Factory(ecc).fromSeed(seed);
    console.log(rootnode);
    return {
        rootnode,
        mnemonic
    }
}

export const deriveAccount = (rootNode, accountIndex = 0) => {
    const derivePath = `m/44'/60'/0'/0/${accountIndex}`;
    const child = rootNode.derivePath(derivePath);

    const pvtKey = ethers.id(child.privateKey.toString('hex'))
    const wallet = new ethers.Wallet(pvtKey);

    return {
        account: accountIndex,
        address: wallet.address,
        privateKey: wallet.privateKey,
        publicKey: wallet.publicKey,
    }
}