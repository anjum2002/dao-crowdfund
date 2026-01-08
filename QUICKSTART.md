# DAO Crowdfund - Quick Start Guide

## 🚀 Quick Setup (5 minutes)

### Step 1: Install Dependencies
```bash
npm install
```

### Step 2: Compile Smart Contract
```bash
npx hardhat compile
```

### Step 3: Run Tests (Optional but Recommended)
```bash
npx hardhat test
```

### Step 4: Deploy Locally

**Terminal 1** - Start local blockchain:
```bash
npx hardhat node
```

**Terminal 2** - Deploy contract:
```bash
npx hardhat run scripts/deploy.js --network localhost
```

**Important**: Copy the deployed contract address!

### Step 5: Configure Frontend

Edit `frontend/src/config.js`:
```javascript
export const CONTRACT_ADDRESS = "PASTE_YOUR_CONTRACT_ADDRESS_HERE";
```

### Step 6: Start Frontend
```bash
npm run dev
```

Open http://localhost:5173 in your browser

### Step 7: Setup MetaMask

1. **Install MetaMask** browser extension if you haven't
2. **Connect to Localhost Network**:
   - Network Name: Localhost 8545
   - RPC URL: http://127.0.0.1:8545
   - Chain ID: 1337
   - Currency: ETH

3. **Import Test Account** (from Hardhat node output):
   - Copy any private key shown in Terminal 1
   - In MetaMask: Account → Import Account → Paste private key

### Step 8: Use the DApp! 🎉

1. Click "Connect MetaMask"
2. Contribute ETH to join the DAO
3. Create proposals
4. Vote on proposals
5. Execute approved proposals

---

## 🌐 Deploy to Testnet (Mumbai/Sepolia)

### Get Test ETH

**Sepolia Testnet**:
- Faucet: https://sepoliafaucet.com

**Mumbai Testnet** (Polygon):
- Faucet: https://faucet.polygon.technology

### Update .env File

```bash
cp .env.example .env
```

Add your keys:
```
PRIVATE_KEY=your_metamask_private_key
ALCHEMY_API_KEY=your_alchemy_api_key
```

### Deploy to Mumbai
```bash
npx hardhat run scripts/deploy.js --network polygon_mumbai
```

### Deploy to Sepolia
```bash
npx hardhat run scripts/deploy.js --network sepolia
```

### Update Frontend Config

In `frontend/src/config.js`, update CONTRACT_ADDRESS with the new deployed address.

### Connect MetaMask to Testnet

1. Add Mumbai network to MetaMask (if not present):
   - Network Name: Mumbai Testnet
   - RPC URL: https://rpc-mumbai.maticvigil.com
   - Chain ID: 80001
   - Currency: MATIC
   - Block Explorer: https://mumbai.polygonscan.com

2. Or select Sepolia from MetaMask network dropdown

---

## 📋 Common Commands

```bash
# Install dependencies
npm install

# Compile contracts
npx hardhat compile

# Run tests
npx hardhat test

# Start local blockchain
npx hardhat node

# Deploy to localhost
npx hardhat run scripts/deploy.js --network localhost

# Deploy to testnet
npx hardhat run scripts/deploy.js --network polygon_mumbai

# Start frontend
npm run dev

# Build frontend for production
npm run build
```

---

## 🐛 Troubleshooting

### "Cannot connect to network"
- Ensure Hardhat node is running in Terminal 1
- Check MetaMask is on the correct network

### "Transaction failed"
- Make sure you have enough test ETH
- Check contract address in config.js is correct
- Verify you're connected to the right network

### "Only contributors can call this function"
- Contribute ETH first to become a DAO member
- Ensure you're using the account that contributed

### "MetaMask not detected"
- Install MetaMask browser extension
- Refresh the page after installation

### Frontend not loading
- Check if Vite dev server is running on port 5173
- Clear browser cache and reload

---

## 📚 Learn More

- **Hardhat**: https://hardhat.org/getting-started
- **Ethers.js**: https://docs.ethers.org
- **Solidity**: https://docs.soliditylang.org
- **React**: https://react.dev
- **MetaMask**: https://docs.metamask.io

---

## ✅ Testing Checklist

- [ ] Contracts compile without errors
- [ ] All tests pass
- [ ] Contract deploys successfully
- [ ] Frontend connects to MetaMask
- [ ] Can contribute ETH
- [ ] Can create proposals
- [ ] Can vote on proposals
- [ ] Can execute approved proposals

---

**Happy Building! 🚀**
