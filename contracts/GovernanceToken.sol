// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

/**
 * @title GovernanceToken
 * @dev ERC20 token for DAO governance
 * Contributors receive governance tokens based on their contribution
 */
contract GovernanceToken {
    
    string public name = "DAO Governance Token";
    string public symbol = "DGOV";
    uint8 public decimals = 18;
    uint256 public totalSupply;
    
    address public owner;
    address public crowdfundContract;
    
    mapping(address => uint256) public balanceOf;
    mapping(address => mapping(address => uint256)) public allowance;
    
    event Transfer(address indexed from, address indexed to, uint256 value);
    event Approval(address indexed owner, address indexed spender, uint256 value);
    event TokensMinted(address indexed to, uint256 amount);
    event TokensBurned(address indexed from, uint256 amount);
    
    modifier onlyOwner() {
        require(msg.sender == owner, "Only owner can call this function");
        _;
    }
    
    modifier onlyCrowdfund() {
        require(msg.sender == crowdfundContract, "Only crowdfund contract can call");
        _;
    }
    
    constructor() {
        owner = msg.sender;
    }
    
    /**
     * @dev Set the crowdfund contract address
     */
    function setCrowdfundContract(address _crowdfundContract) external onlyOwner {
        require(_crowdfundContract != address(0), "Invalid address");
        crowdfundContract = _crowdfundContract;
    }
    
    /**
     * @dev Mint tokens to a contributor (called by crowdfund contract)
     * 1 ETH contribution = 1000 governance tokens
     */
    function mint(address _to, uint256 _ethAmount) external onlyCrowdfund {
        uint256 tokensToMint = _ethAmount * 1000; // 1 ETH = 1000 tokens
        balanceOf[_to] += tokensToMint;
        totalSupply += tokensToMint;
        
        emit TokensMinted(_to, tokensToMint);
        emit Transfer(address(0), _to, tokensToMint);
    }
    
    /**
     * @dev Transfer tokens
     */
    function transfer(address _to, uint256 _value) external returns (bool success) {
        require(_to != address(0), "Invalid recipient");
        require(balanceOf[msg.sender] >= _value, "Insufficient balance");
        
        balanceOf[msg.sender] -= _value;
        balanceOf[_to] += _value;
        
        emit Transfer(msg.sender, _to, _value);
        return true;
    }
    
    /**
     * @dev Approve spender
     */
    function approve(address _spender, uint256 _value) external returns (bool success) {
        allowance[msg.sender][_spender] = _value;
        emit Approval(msg.sender, _spender, _value);
        return true;
    }
    
    /**
     * @dev Transfer from approved address
     */
    function transferFrom(address _from, address _to, uint256 _value) 
        external 
        returns (bool success) 
    {
        require(_to != address(0), "Invalid recipient");
        require(balanceOf[_from] >= _value, "Insufficient balance");
        require(allowance[_from][msg.sender] >= _value, "Insufficient allowance");
        
        balanceOf[_from] -= _value;
        balanceOf[_to] += _value;
        allowance[_from][msg.sender] -= _value;
        
        emit Transfer(_from, _to, _value);
        return true;
    }
    
    /**
     * @dev Burn tokens
     */
    function burn(uint256 _value) external {
        require(balanceOf[msg.sender] >= _value, "Insufficient balance");
        
        balanceOf[msg.sender] -= _value;
        totalSupply -= _value;
        
        emit TokensBurned(msg.sender, _value);
        emit Transfer(msg.sender, address(0), _value);
    }
    
    /**
     * @dev Get voting power of an address
     */
    function getVotingPower(address _voter) external view returns (uint256) {
        return balanceOf[_voter];
    }
}
