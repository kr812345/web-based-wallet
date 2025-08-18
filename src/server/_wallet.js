
import * as bip32 from 'bip32';
import * as bip39 from 'bip39';
import * as ethers from 'ethers';
import * as ecc from 'tiny-secp256k1';

export class Wallet {
    constructor() {
        this.mnemonic = new Uint8Array(),
        this.seed = new Uint8Array(),
        this.rootNode = new Uint8Array(),
        this.path = `m/44'/60'/0'/0/0`,
        this.paths = [],
        this.child = new Uint8Array(),
        this.privateKey = new Uint8Array(),
        this.wallet = new Uint8Array(),
        this.publicKey = new Uint8Array()
    }

    generateMnemonic() {
        this.mnemonic = bip39.generateMnemonic();
        return this.mnemonic;
    }

    async convertMnemonicToSeed () {
        const mnemonic_ = this.mnemonic;
        this.seed = await bip39.mnemonicToSeed(mnemonic_);
        return this.seed;
    }

    createRootNode() {
        const seed = this.seed;
        if (!seed instanceof Uint8Array) console.log(seed);
        this.rootNode = bip32.BIP32Factory(ecc).fromSeed(seed);
        return this.rootNode;
    }

    addPath(newPath) {
        this.path = newPath;
        this.paths.push(newPath);
        return this.path;
    }

    getAllPath() {
        return this.paths;
    }

    createChild() {
        if (!this.rootNode) return new Error("Create a root node first");
        const rootNode = this.rootNode;
        this.child = rootNode.derivePath(this.path);
        const pvtKey = this.child.privateKey.toString('hex');
        // console.log((child.privateKey));
        
        const pvtKey32 = ethers.id(pvtKey);
        
        this.wallet = new ethers.Wallet(pvtKey32);
        
        this.privateKey = this.wallet.privateKey;
        this.publicKey = this.wallet.address;

        return {
            privateKey: this.privateKey,
            publicKey: this.publicKey,
            mnemonic: this.mnemonic
        }
    }
}

export default async function createWallet() {
    const myWallet = new Wallet();

    myWallet.generateMnemonic();
    await myWallet.convertMnemonicToSeed();
    myWallet.createRootNode();
    
    const walletData = myWallet.createChild();
    
    return {
        publicKey: walletData.publicKey,
        privateKey: walletData.privateKey,
        mnemonic: walletData.mnemonic.split(' ')
    }
}
