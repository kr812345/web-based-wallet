
---

# Web-Based Wallet (Basic Version)

A simple web-based wallet that allows users to generate a mnemonic phrase, initialize an account with an address and private key, and create new accounts directly in the browser.

---

## 🚀 Overview

This project is the **basic version** of a non-custodial wallet.

* On first load, the app generates a **mnemonic phrase**.
* From the mnemonic, it initializes an **account** with:

  * Wallet **Address**
  * Wallet **Private Key**
* Users can also create additional accounts.

---

## ✨ Features (Current)

* 🔑 Generate **Mnemonic Phrase**
* 🆔 Initialize account with **Address** + **Private Key**
* ➕ Create **new accounts**
* ⚡ Runs fully in the browser (no backend needed)

---

## 🛠 Tech Stack

* **Frontend**: React / Next.js
* **Styling**: Tailwind CSS
* **Wallet Core**: Ethers.js, BIP39, BIP32

---

## ⚙️ Setup & Installation

1. Clone the repo:

   ```bash
   git clone https://github.com/your-username/web-wallet.git
   cd web-wallet
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start development server:

   ```bash
   npm run dev
   ```

4. Open in browser:
   [http://localhost:3000](http://localhost:3000)

---

## 📖 Usage

1. On page load → A **mnemonic phrase** is shown to the user.
2. The wallet initializes with:

   * **Wallet Address**
   * **Private Key**
3. Click the **“Create Account”** button → Generates a new account with a fresh address + private key.

---

## 📂 Project Structure

```
web-wallet/
│── src/
│   ├── components/   # UI components (wallet display, button)
│   ├── pages/        # Next.js pages
│   ├── utils/        # Mnemonic + wallet helper functions
│── public/           # Static assets
│── package.json
│── README.md
```

---

## 🔒 Security Note

⚠️ This is a **basic prototype** for learning/demo purposes.

* Private keys & mnemonics are visible in the UI (not secure).
* Do **NOT** use this wallet for real funds.
* For production, always implement **encryption & secure storage**.

---

## 📜 License

MIT License – feel free to use, learn, and improve.

---

