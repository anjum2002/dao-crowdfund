// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

/**
 * @title DAOCrowdfund
 * @dev A decentralized crowdfunding platform with DAO governance
 * Contributors become DAO members and vote on fund utilization
 */
contract DAOCrowdfund {
    
    // Struct to represent a funding proposal
    struct Proposal {
        uint256 id;
        address payable recipient;
        uint256 amount;
        string description;
        uint256 voteCount;
        uint256 yesVotes;
        uint256 noVotes;
        bool executed;
        uint256 deadline;
        mapping(address => bool) voters;
    }
    
    // State variables
    address public owner;
    uint256 public totalFunds;
    uint256 public totalContributors;
    uint256 public proposalCount;
    uint256 public votingPeriod = 3 days;
    
    // Mappings
    mapping(address => uint256) public contributions;
    mapping(uint256 => Proposal) public proposals;
    mapping(address => bool) public isContributor;
    
    // Events
    event ContributionReceived(address indexed contributor, uint256 amount);
    event ProposalCreated(uint256 indexed proposalId, address recipient, uint256 amount, string description);
    event VoteCast(uint256 indexed proposalId, address indexed voter, bool vote);
    event ProposalExecuted(uint256 indexed proposalId, address recipient, uint256 amount);
    event FundsWithdrawn(address indexed contributor, uint256 amount);
    
    // Modifiers
    modifier onlyOwner() {
        require(msg.sender == owner, "Only owner can call this function");
        _;
    }
    
    modifier onlyContributor() {
        require(isContributor[msg.sender], "Only contributors can call this function");
        _;
    }
    
    modifier proposalExists(uint256 _proposalId) {
        require(_proposalId > 0 && _proposalId <= proposalCount, "Proposal does not exist");
        _;
    }
    
    constructor() {
        owner = msg.sender;
    }
    
    /**
     * @dev Contribute ETH to the crowdfunding campaign
     * Contributors automatically become DAO members
     */
    function contribute() external payable {
        require(msg.value > 0, "Contribution must be greater than 0");
        
        if (!isContributor[msg.sender]) {
            isContributor[msg.sender] = true;
            totalContributors++;
        }
        
        contributions[msg.sender] += msg.value;
        totalFunds += msg.value;
        
        emit ContributionReceived(msg.sender, msg.value);
    }
    
    /**
     * @dev Create a new proposal for fund utilization
     * @param _recipient Address that will receive funds if proposal passes
     * @param _amount Amount of ETH to be released
     * @param _description Description of the proposal
     */
    function createProposal(
        address payable _recipient,
        uint256 _amount,
        string memory _description
    ) external onlyContributor {
        require(_recipient != address(0), "Invalid recipient address");
        require(_amount > 0, "Amount must be greater than 0");
        require(_amount <= address(this).balance, "Insufficient contract balance");
        require(bytes(_description).length > 0, "Description cannot be empty");
        
        proposalCount++;
        Proposal storage newProposal = proposals[proposalCount];
        newProposal.id = proposalCount;
        newProposal.recipient = _recipient;
        newProposal.amount = _amount;
        newProposal.description = _description;
        newProposal.voteCount = 0;
        newProposal.yesVotes = 0;
        newProposal.noVotes = 0;
        newProposal.executed = false;
        newProposal.deadline = block.timestamp + votingPeriod;
        
        emit ProposalCreated(proposalCount, _recipient, _amount, _description);
    }
    
    /**
     * @dev Vote on a proposal
     * @param _proposalId ID of the proposal to vote on
     * @param _vote True for YES, False for NO
     */
    function vote(uint256 _proposalId, bool _vote) 
        external 
        onlyContributor 
        proposalExists(_proposalId) 
    {
        Proposal storage proposal = proposals[_proposalId];
        
        require(block.timestamp < proposal.deadline, "Voting period has ended");
        require(!proposal.executed, "Proposal already executed");
        require(!proposal.voters[msg.sender], "Already voted on this proposal");
        
        proposal.voters[msg.sender] = true;
        proposal.voteCount++;
        
        // Weight votes by contribution amount
        uint256 votingPower = contributions[msg.sender];
        
        if (_vote) {
            proposal.yesVotes += votingPower;
        } else {
            proposal.noVotes += votingPower;
        }
        
        emit VoteCast(_proposalId, msg.sender, _vote);
    }
    
    /**
     * @dev Execute a proposal if it has passed
     * @param _proposalId ID of the proposal to execute
     */
    function executeProposal(uint256 _proposalId) 
        external 
        proposalExists(_proposalId) 
    {
        Proposal storage proposal = proposals[_proposalId];
        
        require(block.timestamp >= proposal.deadline, "Voting period not ended");
        require(!proposal.executed, "Proposal already executed");
        require(proposal.yesVotes > proposal.noVotes, "Proposal did not pass");
        require(address(this).balance >= proposal.amount, "Insufficient contract balance");
        
        proposal.executed = true;
        
        // Transfer funds to recipient
        (bool success, ) = proposal.recipient.call{value: proposal.amount}("");
        require(success, "Transfer failed");
        
        totalFunds -= proposal.amount;
        
        emit ProposalExecuted(_proposalId, proposal.recipient, proposal.amount);
    }
    
    /**
     * @dev Get proposal details
     * @param _proposalId ID of the proposal
     */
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
    {
        Proposal storage proposal = proposals[_proposalId];
        return (
            proposal.id,
            proposal.recipient,
            proposal.amount,
            proposal.description,
            proposal.voteCount,
            proposal.yesVotes,
            proposal.noVotes,
            proposal.executed,
            proposal.deadline
        );
    }
    
    /**
     * @dev Check if an address has voted on a proposal
     */
    function hasVoted(uint256 _proposalId, address _voter) 
        external 
        view 
        proposalExists(_proposalId) 
        returns (bool) 
    {
        return proposals[_proposalId].voters[_voter];
    }
    
    /**
     * @dev Get contract balance
     */
    function getContractBalance() external view returns (uint256) {
        return address(this).balance;
    }
    
    /**
     * @dev Update voting period (only owner)
     */
    function setVotingPeriod(uint256 _newPeriod) external onlyOwner {
        require(_newPeriod > 0, "Voting period must be greater than 0");
        votingPeriod = _newPeriod;
    }
    
    /**
     * @dev Fallback function to receive ETH
     */
    receive() external payable {
        if (!isContributor[msg.sender]) {
            isContributor[msg.sender] = true;
            totalContributors++;
        }
        contributions[msg.sender] += msg.value;
        totalFunds += msg.value;
        emit ContributionReceived(msg.sender, msg.value);
    }
}
