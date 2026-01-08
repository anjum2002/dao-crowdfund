// Contract configuration
export const CONTRACT_ADDRESS = "YOUR_DEPLOYED_CONTRACT_ADDRESS_HERE";

export const CONTRACT_ABI = [
  "function contribute() external payable",
  "function createProposal(address payable _recipient, uint256 _amount, string memory _description) external",
  "function vote(uint256 _proposalId, bool _vote) external",
  "function executeProposal(uint256 _proposalId) external",
  "function getProposal(uint256 _proposalId) external view returns (uint256 id, address recipient, uint256 amount, string memory description, uint256 voteCount, uint256 yesVotes, uint256 noVotes, bool executed, uint256 deadline)",
  "function hasVoted(uint256 _proposalId, address _voter) external view returns (bool)",
  "function getContractBalance() external view returns (uint256)",
  "function contributions(address) external view returns (uint256)",
  "function totalFunds() external view returns (uint256)",
  "function totalContributors() external view returns (uint256)",
  "function proposalCount() external view returns (uint256)",
  "function isContributor(address) external view returns (bool)",
  "event ContributionReceived(address indexed contributor, uint256 amount)",
  "event ProposalCreated(uint256 indexed proposalId, address recipient, uint256 amount, string description)",
  "event VoteCast(uint256 indexed proposalId, address indexed voter, bool vote)",
  "event ProposalExecuted(uint256 indexed proposalId, address recipient, uint256 amount)"
];

// Network configurations
export const NETWORKS = {
  localhost: {
    chainId: "0x539", // 1337
    chainName: "Localhost",
    rpcUrls: ["http://127.0.0.1:8545"]
  },
  sepolia: {
    chainId: "0xaa36a7", // 11155111
    chainName: "Sepolia Testnet",
    rpcUrls: ["https://rpc.sepolia.org"],
    blockExplorerUrls: ["https://sepolia.etherscan.io"]
  },
  polygon: {
    chainId: "0x89", // 137
    chainName: "Polygon Mainnet",
    rpcUrls: ["https://polygon-rpc.com"],
    blockExplorerUrls: ["https://polygonscan.com"],
    nativeCurrency: {
      name: "MATIC",
      symbol: "MATIC",
      decimals: 18
    }
  },
  mumbai: {
    chainId: "0x13881", // 80001
    chainName: "Mumbai Testnet",
    rpcUrls: ["https://rpc-mumbai.maticvigil.com"],
    blockExplorerUrls: ["https://mumbai.polygonscan.com"],
    nativeCurrency: {
      name: "MATIC",
      symbol: "MATIC",
      decimals: 18
    }
  }
};
