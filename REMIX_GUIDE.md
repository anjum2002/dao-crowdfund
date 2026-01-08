# Remix IDE Deployment Guide

This guide shows how to deploy the DAO Crowdfund contract using Remix IDE.

## 🌐 Access Remix IDE

Visit: https://remix.ethereum.org

## 📝 Step 1: Create New File

1. In the File Explorer (left panel), click the **"+"** icon
2. Name the file: `DAOCrowdfund.sol`
3. Copy the entire contract code from `contracts/DAOCrowdfund.sol`
4. Paste it into the Remix editor

## ⚙️ Step 2: Compile the Contract

1. Click on the **"Solidity Compiler"** tab (left sidebar)
2. Select compiler version: **0.8.20** or higher
3. Click **"Compile DAOCrowdfund.sol"**
4. Wait for successful compilation (green checkmark)

## 🚀 Step 3: Deploy the Contract

### Option A: Deploy to JavaScript VM (Testing)

1. Click on **"Deploy & Run Transactions"** tab
2. Set Environment to: **"Remix VM (Shanghai)"**
3. Click **"Deploy"**
4. Contract appears under "Deployed Contracts"

### Option B: Deploy to Testnet (Mumbai/Sepolia)

1. **Setup MetaMask**:
   - Install MetaMask browser extension
   - Get test tokens from faucet
   - Connect to Mumbai or Sepolia network

2. **In Remix**:
   - Environment: **"Injected Provider - MetaMask"**
   - Confirm MetaMask connection
   - Click **"Deploy"**
   - Confirm transaction in MetaMask
   - Wait for deployment confirmation

3. **Save Contract Address**:
   - Copy the deployed contract address
   - Update `frontend/src/config.js` with this address

## 🧪 Step 4: Test the Contract in Remix

### Contribute to Crowdfund

1. Expand your deployed contract
2. Find the **"contribute"** function (orange button)
3. Enter value (e.g., "1000000000000000000" for 1 ETH)
4. Click **"contribute"**
5. Confirm transaction

### Create a Proposal

1. Find **"createProposal"** function
2. Fill in parameters:
   ```
   _recipient: 0x1234... (recipient address)
   _amount: 500000000000000000 (0.5 ETH in wei)
   _description: "Marketing campaign for Q1"
   ```
3. Click **"transact"**

### Vote on Proposal

1. Find **"vote"** function
2. Enter:
   ```
   _proposalId: 1
   _vote: true (for YES) or false (for NO)
   ```
3. Click **"transact"**

### View Proposal Details

1. Find **"getProposal"** function (blue button - view function)
2. Enter `_proposalId: 1`
3. Click **"call"**
4. View proposal details in output

### Execute Proposal

After voting period (3 days):
1. Find **"executeProposal"** function
2. Enter `_proposalId: 1`
3. Click **"transact"**

## 📊 View Functions (No Gas)

These functions are free to call:

- **totalFunds**: Get total ETH in contract
- **totalContributors**: Number of contributors
- **proposalCount**: Total proposals
- **contributions**: Enter address to see contribution
- **isContributor**: Check if address is contributor
- **getContractBalance**: Current contract balance
- **hasVoted**: Check if address voted on proposal

## 💡 Tips for Remix

### Converting ETH to Wei

Use Remix's unit converter or:
- 1 ETH = 1000000000000000000 Wei
- 0.1 ETH = 100000000000000000 Wei
- 0.01 ETH = 10000000000000000 Wei

### Fast Forward Time (Testing)

For testing proposal execution in Remix VM:
1. This is automatic in test networks
2. For real testing, deploy to testnet and wait
3. Or modify contract to reduce voting period for testing

### Multiple Accounts

In Remix VM:
1. Use the **"Account"** dropdown
2. Switch between different test accounts
3. Each account can contribute and vote separately

### Debugging

1. Enable **"Debug"** in Deploy & Run
2. Check console for transaction logs
3. Use **"Debugger"** tab for step-through debugging

## 🌐 Network Configuration

### Polygon Mumbai Testnet

```
Network Name: Mumbai Testnet
RPC URL: https://rpc-mumbai.maticvigil.com
Chain ID: 80001
Currency Symbol: MATIC
Block Explorer: https://mumbai.polygonscan.com
```

**Faucet**: https://faucet.polygon.technology

### Ethereum Sepolia Testnet

```
Network Name: Sepolia
RPC URL: https://rpc.sepolia.org
Chain ID: 11155111
Currency Symbol: ETH
Block Explorer: https://sepolia.etherscan.io
```

**Faucet**: https://sepoliafaucet.com

## ✅ Verification

### Verify on PolygonScan (Mumbai)

1. Go to: https://mumbai.polygonscan.com
2. Search for your contract address
3. Click **"Contract"** → **"Verify and Publish"**
4. Fill in:
   - Compiler Type: Solidity (Single file)
   - Compiler Version: v0.8.20
   - License: MIT
5. Paste contract source code
6. Submit verification

### Verify on Etherscan (Sepolia)

Same process at: https://sepolia.etherscan.io

## 🔍 Common Issues

**"Gas estimation failed"**
- Increase gas limit manually
- Check if you have enough test tokens

**"Transaction failed"**
- Ensure you meet function requirements
- Check if you're a contributor for restricted functions

**"MetaMask connection failed"**
- Refresh Remix
- Reconnect MetaMask
- Check you're on the correct network

**"Out of gas"**
- Increase gas limit in transaction
- Use recommended gas settings

## 📝 Example Workflow

1. **Deploy Contract** ✅
2. **Account 1**: Contribute 2 ETH
3. **Account 2**: Contribute 1 ETH
4. **Account 1**: Create proposal for 0.5 ETH
5. **Account 1**: Vote YES
6. **Account 2**: Vote YES
7. **Wait 3 days** (or use testnet)
8. **Anyone**: Execute proposal
9. **Verify**: Check recipient received funds

## 🎓 Learning Resources

- **Remix Documentation**: https://remix-ide.readthedocs.io
- **Solidity Docs**: https://docs.soliditylang.org
- **MetaMask Guide**: https://docs.metamask.io

---

**Happy Deploying with Remix! 🎉**
