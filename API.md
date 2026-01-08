# API Reference

## Smart Contract Functions

### Public State-Changing Functions

#### `contribute()`
Contribute ETH to the crowdfunding campaign and become a DAO member.

```solidity
function contribute() external payable
```

**Parameters**: None (send ETH with transaction)

**Requirements**:
- `msg.value` > 0

**Events**: `ContributionReceived(contributor, amount)`

**Example**:
```javascript
await contract.contribute({ value: ethers.parseEther("1.0") });
```

---

#### `createProposal(address payable _recipient, uint256 _amount, string memory _description)`
Create a new proposal for fund utilization.

```solidity
function createProposal(
    address payable _recipient,
    uint256 _amount,
    string memory _description
) external onlyContributor
```

**Parameters**:
- `_recipient`: Address that will receive funds if proposal passes
- `_amount`: Amount of ETH to be released (in wei)
- `_description`: Description of the proposal

**Requirements**:
- Caller must be a contributor
- `_recipient` != zero address
- `_amount` > 0
- `_amount` <= contract balance
- `_description` not empty

**Events**: `ProposalCreated(proposalId, recipient, amount, description)`

**Example**:
```javascript
await contract.createProposal(
    "0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb",
    ethers.parseEther("2.0"),
    "Marketing campaign for Q1 2026"
);
```

---

#### `vote(uint256 _proposalId, bool _vote)`
Vote on a proposal.

```solidity
function vote(uint256 _proposalId, bool _vote) 
    external 
    onlyContributor 
    proposalExists(_proposalId)
```

**Parameters**:
- `_proposalId`: ID of the proposal to vote on
- `_vote`: `true` for YES, `false` for NO

**Requirements**:
- Caller must be a contributor
- Proposal must exist
- Voting period must be active
- Proposal must not be executed
- Caller must not have already voted

**Events**: `VoteCast(proposalId, voter, vote)`

**Example**:
```javascript
// Vote YES
await contract.vote(1, true);

// Vote NO
await contract.vote(1, false);
```

---

#### `executeProposal(uint256 _proposalId)`
Execute a passed proposal after voting period ends.

```solidity
function executeProposal(uint256 _proposalId) 
    external 
    proposalExists(_proposalId)
```

**Parameters**:
- `_proposalId`: ID of the proposal to execute

**Requirements**:
- Proposal must exist
- Voting period must have ended
- Proposal must not be already executed
- YES votes must exceed NO votes
- Contract must have sufficient balance

**Events**: `ProposalExecuted(proposalId, recipient, amount)`

**Example**:
```javascript
await contract.executeProposal(1);
```

---

#### `setVotingPeriod(uint256 _newPeriod)`
Update the voting period duration (owner only).

```solidity
function setVotingPeriod(uint256 _newPeriod) external onlyOwner
```

**Parameters**:
- `_newPeriod`: New voting period in seconds

**Requirements**:
- Caller must be owner
- `_newPeriod` > 0

**Example**:
```javascript
// Set to 7 days
await contract.setVotingPeriod(7 * 24 * 60 * 60);
```

---

### View Functions (No Gas Cost)

#### `getProposal(uint256 _proposalId)`
Get detailed information about a proposal.

```solidity
function getProposal(uint256 _proposalId) 
    external 
    view 
    proposalExists(_proposalId) 
    returns (
        uint256 id,
        address recipient,
        uint256 amount,
        string memory description,
        uint256 voteCount,
        uint256 yesVotes,
        uint256 noVotes,
        bool executed,
        uint256 deadline
    )
```

**Parameters**:
- `_proposalId`: ID of the proposal

**Returns**:
- `id`: Proposal ID
- `recipient`: Recipient address
- `amount`: Amount in wei
- `description`: Proposal description
- `voteCount`: Number of addresses that voted
- `yesVotes`: Total YES vote weight (in wei)
- `noVotes`: Total NO vote weight (in wei)
- `executed`: Whether proposal was executed
- `deadline`: Voting deadline timestamp

**Example**:
```javascript
const proposal = await contract.getProposal(1);
console.log("Amount:", ethers.formatEther(proposal.amount));
```

---

#### `hasVoted(uint256 _proposalId, address _voter)`
Check if an address has voted on a proposal.

```solidity
function hasVoted(uint256 _proposalId, address _voter) 
    external 
    view 
    proposalExists(_proposalId) 
    returns (bool)
```

**Parameters**:
- `_proposalId`: ID of the proposal
- `_voter`: Address to check

**Returns**: `true` if address has voted, `false` otherwise

**Example**:
```javascript
const voted = await contract.hasVoted(1, userAddress);
if (voted) {
    console.log("User has already voted");
}
```

---

#### `getContractBalance()`
Get the current ETH balance of the contract.

```solidity
function getContractBalance() external view returns (uint256)
```

**Returns**: Contract balance in wei

**Example**:
```javascript
const balance = await contract.getContractBalance();
console.log("Balance:", ethers.formatEther(balance), "ETH");
```

---

### Public State Variables (Automatically Generated Getters)

#### `owner`
```solidity
address public owner;
```
Returns the contract owner address.

```javascript
const ownerAddress = await contract.owner();
```

---

#### `totalFunds`
```solidity
uint256 public totalFunds;
```
Returns total ETH contributed (in wei).

```javascript
const funds = await contract.totalFunds();
console.log("Total:", ethers.formatEther(funds), "ETH");
```

---

#### `totalContributors`
```solidity
uint256 public totalContributors;
```
Returns number of unique contributors.

```javascript
const count = await contract.totalContributors();
console.log("Contributors:", count.toString());
```

---

#### `proposalCount`
```solidity
uint256 public proposalCount;
```
Returns total number of proposals created.

```javascript
const count = await contract.proposalCount();
console.log("Proposals:", count.toString());
```

---

#### `votingPeriod`
```solidity
uint256 public votingPeriod;
```
Returns voting period duration in seconds (default: 259200 = 3 days).

```javascript
const period = await contract.votingPeriod();
console.log("Period:", period.toString(), "seconds");
```

---

#### `contributions(address)`
```solidity
mapping(address => uint256) public contributions;
```
Returns contribution amount for a specific address.

```javascript
const contribution = await contract.contributions(userAddress);
console.log("Your contribution:", ethers.formatEther(contribution), "ETH");
```

---

#### `isContributor(address)`
```solidity
mapping(address => bool) public isContributor;
```
Returns whether an address is a contributor.

```javascript
const isMember = await contract.isContributor(userAddress);
if (isMember) {
    console.log("You are a DAO member!");
}
```

---

## Events

### `ContributionReceived`
```solidity
event ContributionReceived(address indexed contributor, uint256 amount);
```

Emitted when someone contributes ETH.

**Parameters**:
- `contributor`: Address that contributed
- `amount`: Amount contributed (wei)

**Listen in Frontend**:
```javascript
contract.on("ContributionReceived", (contributor, amount) => {
    console.log(`${contributor} contributed ${ethers.formatEther(amount)} ETH`);
});
```

---

### `ProposalCreated`
```solidity
event ProposalCreated(
    uint256 indexed proposalId,
    address recipient,
    uint256 amount,
    string description
);
```

Emitted when a new proposal is created.

**Listen in Frontend**:
```javascript
contract.on("ProposalCreated", (proposalId, recipient, amount, description) => {
    console.log(`New proposal #${proposalId}: ${description}`);
});
```

---

### `VoteCast`
```solidity
event VoteCast(
    uint256 indexed proposalId,
    address indexed voter,
    bool vote
);
```

Emitted when someone votes on a proposal.

**Listen in Frontend**:
```javascript
contract.on("VoteCast", (proposalId, voter, vote) => {
    console.log(`${voter} voted ${vote ? 'YES' : 'NO'} on proposal #${proposalId}`);
});
```

---

### `ProposalExecuted`
```solidity
event ProposalExecuted(
    uint256 indexed proposalId,
    address recipient,
    uint256 amount
);
```

Emitted when a proposal is executed.

**Listen in Frontend**:
```javascript
contract.on("ProposalExecuted", (proposalId, recipient, amount) => {
    console.log(`Proposal #${proposalId} executed: ${ethers.formatEther(amount)} ETH sent`);
});
```

---

## Frontend Integration Examples

### Initialize Contract
```javascript
import { ethers } from 'ethers';
import { CONTRACT_ADDRESS, CONTRACT_ABI } from './config';

const provider = new ethers.BrowserProvider(window.ethereum);
const signer = await provider.getSigner();
const contract = new ethers.Contract(CONTRACT_ADDRESS, CONTRACT_ABI, signer);
```

### Complete Flow Example
```javascript
// 1. Contribute
const contributeTx = await contract.contribute({
    value: ethers.parseEther("1.0")
});
await contributeTx.wait();

// 2. Create Proposal
const createTx = await contract.createProposal(
    "0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb",
    ethers.parseEther("0.5"),
    "Development costs"
);
await createTx.wait();

// 3. Vote on Proposal
const voteTx = await contract.vote(1, true);
await voteTx.wait();

// 4. Check Proposal Status
const proposal = await contract.getProposal(1);
console.log("YES votes:", ethers.formatEther(proposal.yesVotes));
console.log("NO votes:", ethers.formatEther(proposal.noVotes));

// 5. Execute (after voting period)
const executeTx = await contract.executeProposal(1);
await executeTx.wait();
```

---

## Error Messages

| Error | Meaning |
|-------|---------|
| "Contribution must be greater than 0" | Tried to contribute 0 ETH |
| "Only contributors can call this function" | Non-contributor tried to use restricted function |
| "Proposal does not exist" | Invalid proposal ID |
| "Invalid recipient address" | Recipient is zero address |
| "Amount must be greater than 0" | Proposal amount is 0 |
| "Insufficient contract balance" | Not enough ETH in contract |
| "Description cannot be empty" | Empty proposal description |
| "Voting period has ended" | Tried to vote after deadline |
| "Proposal already executed" | Tried to vote/execute already executed proposal |
| "Already voted on this proposal" | Tried to vote twice |
| "Voting period not ended" | Tried to execute before deadline |
| "Proposal did not pass" | Tried to execute failed proposal |
| "Transfer failed" | ETH transfer to recipient failed |

---

**Last Updated**: January 2026
