# 🏛️ DAO-based Crowdfunding DApp

A decentralized crowdfunding platform using Solidity where contributors collectively vote on fund utilization, ensuring transparent and trustless governance.

## 🌟 Features

- **💰 Decentralized Contributions**: Anyone can contribute ETH to the crowdfunding campaign
- **🎫 Automatic DAO Membership**: Contributors automatically become DAO members with voting rights
- **🗳️ Democratic Voting**: DAO members vote on proposals for fund utilization
- **⚖️ Weighted Voting**: Votes are weighted by contribution amount for fair governance
- **✅ Majority Rules**: Funds are released only if majority votes YES
- **⏰ Time-bound Voting**: Each proposal has a 3-day voting period
- **🔒 Trustless Execution**: Smart contract automatically executes approved proposals
- **📊 Full Transparency**: All transactions and votes are on-chain and verifiable

## 🛠️ Technology Stack

- **Blockchain**: Ethereum / Polygon
- **Smart Contract**: Solidity ^0.8.0
- **Development Framework**: Hardhat
- **Frontend**: React + Vite
- **Web3 Library**: Ethers.js v6
- **Wallet**: MetaMask
- **IDE**: Remix IDE / VS Code

## 📁 Project Structure

```
dao-crowdfund/
├── contracts/
│   └── DAOCrowdfund.sol          # Main smart contract
├── scripts/
│   └── deploy.js                  # Deployment script
├── test/
│   └── DAOCrowdfund.test.js      # Contract tests
├── frontend/
│   ├── src/
│   │   ├── App.jsx               # Main React component
│   │   ├── config.js             # Contract configuration
│   │   ├── index.css             # Styling
│   │   └── main.jsx              # Entry point
│   └── index.html                # HTML template
├── hardhat.config.js             # Hardhat configuration
├── package.json                  # Dependencies
└── README.md                     # This file
```

## 🚀 Getting Started

### Prerequisites

- Node.js v16+ and npm/yarn
- MetaMask wallet extension
- Test ETH (for testnets) or ETH (for mainnet)

### Installation

1. **Clone and navigate to the project**:
   ```bash
   cd dao-crowdfund
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Set up environment variables**:
   ```bash
   cp .env.example .env
   ```
   Edit `.env` and add your private key and API keys:
   ```
   PRIVATE_KEY=your_private_key_here
   ALCHEMY_API_KEY=your_alchemy_api_key_here
   ```

### Compilation

Compile the smart contracts:
```bash
npx hardhat compile
```

### Testing

Run the test suite:
```bash
npx hardhat test
```

Expected output shows all tests passing for:
- Contributions
- Proposal creation
- Voting mechanism
- Proposal execution

## 📝 Deployment

### Local Deployment (Hardhat Network)

1. **Start local Hardhat node**:
   ```bash
   npx hardhat node
   ```

2. **Deploy contract** (in a new terminal):
   ```bash
   npx hardhat run scripts/deploy.js --network localhost
   ```

3. **Note the deployed contract address** and update `frontend/src/config.js`:
   ```javascript
   export const CONTRACT_ADDRESS = "YOUR_DEPLOYED_CONTRACT_ADDRESS";
   ```

### Testnet Deployment (Sepolia/Mumbai)

Deploy to Sepolia testnet:
```bash
npx hardhat run scripts/deploy.js --network sepolia
```

Deploy to Polygon Mumbai testnet:
```bash
npx hardhat run scripts/deploy.js --network polygon_mumbai
```

### Mainnet Deployment

⚠️ **Warning**: Ensure thorough testing before mainnet deployment!

```bash
npx hardhat run scripts/deploy.js --network polygon
```

## 🌐 Running the Frontend

1. **Start the development server**:
   ```bash
   npm run dev
   ```

2. **Open your browser** to `http://localhost:5173`

3. **Connect MetaMask**:
   - Make sure MetaMask is installed
   - Connect to the correct network (localhost/testnet/mainnet)
   - Import test accounts if using local Hardhat node

## 📱 Using the DApp

### 1. Connect Wallet
Click "Connect MetaMask" to connect your wallet

### 2. Contribute to Crowdfund
- Enter amount in ETH
- Click "Contribute & Join DAO"
- Confirm transaction in MetaMask
- You're now a DAO member! 🎉

### 3. Create Proposals
As a DAO member, you can create proposals:
- Enter recipient address
- Enter amount to be released
- Add description explaining the purpose
- Submit proposal

### 4. Vote on Proposals
- View all active proposals
- Click "Vote YES" or "Vote NO"
- Your vote is weighted by your contribution
- Each member can vote once per proposal

### 5. Execute Proposals
- After voting period ends (3 days)
- If YES votes > NO votes
- Any member can execute the proposal
- Funds are automatically transferred to recipient

## 🔧 Smart Contract Functions

### Public Functions

- `contribute()`: Contribute ETH and become a DAO member
- `createProposal(recipient, amount, description)`: Create a new funding proposal
- `vote(proposalId, vote)`: Vote YES (true) or NO (false) on a proposal
- `executeProposal(proposalId)`: Execute a passed proposal after voting period
- `getProposal(proposalId)`: Get proposal details
- `hasVoted(proposalId, voter)`: Check if address has voted
- `getContractBalance()`: Get contract's ETH balance

### View Functions

- `contributions(address)`: Get contribution amount for an address
- `isContributor(address)`: Check if address is a contributor
- `totalFunds`: Total ETH in the contract
- `totalContributors`: Number of unique contributors
- `proposalCount`: Total number of proposals created
- `votingPeriod`: Duration of voting period (default: 3 days)

## 🔐 Security Features

- ✅ ReentrancyGuard protection (via Hardhat toolbox)
- ✅ Proper access control with modifiers
- ✅ Safe math operations (Solidity 0.8+)
- ✅ Input validation on all functions
- ✅ Event emission for transparency
- ✅ Time-based voting deadlines
- ✅ One vote per contributor per proposal
- ✅ Execution only after voting period and majority approval

## 🧪 Testing Guide

The test suite covers:

1. **Contribution Tests**:
   - Accepting valid contributions
   - Rejecting zero contributions
   - Tracking multiple contributors

2. **Proposal Tests**:
   - Creating proposals by contributors
   - Preventing non-contributors from creating proposals
   - Validating proposal parameters

3. **Voting Tests**:
   - Allowing contributors to vote
   - Preventing double voting
   - Weighting votes by contribution amount

4. **Execution Tests**:
   - Executing proposals with majority YES votes
   - Preventing execution of failed proposals
   - Time-based execution validation

Run tests with:
```bash
npx hardhat test
```

## 📊 Network Configuration

### Supported Networks

- **Localhost**: Local Hardhat development
- **Sepolia**: Ethereum testnet
- **Polygon Mumbai**: Polygon testnet
- **Polygon Mainnet**: Production deployment

Configure networks in `hardhat.config.js`

## 🎨 UI Features

- **Modern Dark Theme**: Sleek gradient design
- **Responsive Layout**: Works on all devices
- **Real-time Updates**: Live contract data
- **Interactive Voting**: Visual progress bars
- **Status Indicators**: Clear proposal states
- **MetaMask Integration**: Seamless wallet connection
- **Error Handling**: User-friendly error messages

## 🔄 Workflow Example

1. **Alice contributes 5 ETH** → Becomes DAO member
2. **Bob contributes 3 ETH** → Becomes DAO member
3. **Alice creates proposal** → "Marketing campaign - 2 ETH to 0x123..."
4. **Voting period starts** → 3 days
5. **Alice votes YES** → 5 ETH weight
6. **Bob votes YES** → 3 ETH weight
7. **Voting period ends** → YES: 8 ETH, NO: 0 ETH
8. **Anyone executes proposal** → 2 ETH sent to 0x123...

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## ⚠️ Disclaimer

This is a demo project for educational purposes. Audit the smart contract thoroughly before using with real funds. The developers are not responsible for any losses.

## 📄 License

MIT License - see LICENSE file for details

## 🆘 Support

For issues and questions:
- Open an issue on GitHub
- Check Hardhat documentation: https://hardhat.org
- Ethers.js docs: https://docs.ethers.org
- Solidity docs: https://docs.soliditylang.org

## 🎯 Future Enhancements

- [ ] Quadratic voting mechanism
- [ ] Proposal categories and tags
- [ ] Delegate voting rights
- [ ] Multi-signature execution
- [ ] NFT-based membership badges
- [ ] Proposal amendments
- [ ] Veto power for founder
- [ ] Treasury diversification
- [ ] Mobile app version
- [ ] Proposal discussion forum

---

**Built with ❤️ for decentralized governance**
