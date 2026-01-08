// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

import "./DAOCrowdfund.sol";
import "./GovernanceToken.sol";

/**
 * @title ProjectManager
 * @dev Manages multiple crowdfunding projects with governance tokens
 */
contract ProjectManager {
    
    struct Project {
        uint256 id;
        string name;
        string description;
        address creator;
        address crowdfundAddress;
        address tokenAddress;
        uint256 goalAmount;
        uint256 createdAt;
        bool isActive;
        string category;
        string imageUrl;
    }
    
    struct User {
        address userAddress;
        string username;
        string email;
        string profileImage;
        uint256 totalContributed;
        uint256 projectsCreated;
        uint256 projectsBacked;
        uint256 registeredAt;
    }
    
    uint256 public projectCount;
    uint256 public userCount;
    
    mapping(uint256 => Project) public projects;
    mapping(address => User) public users;
    mapping(address => bool) public isRegistered;
    mapping(address => uint256[]) public userProjects;
    mapping(address => uint256[]) public userContributions;
    
    event ProjectCreated(uint256 indexed projectId, address indexed creator, string name);
    event UserRegistered(address indexed user, string username);
    event ContributionMade(uint256 indexed projectId, address indexed contributor, uint256 amount);
    
    /**
     * @dev Register a new user
     */
    function registerUser(
        string memory _username,
        string memory _email,
        string memory _profileImage
    ) external {
        require(!isRegistered[msg.sender], "User already registered");
        require(bytes(_username).length > 0, "Username required");
        
        users[msg.sender] = User({
            userAddress: msg.sender,
            username: _username,
            email: _email,
            profileImage: _profileImage,
            totalContributed: 0,
            projectsCreated: 0,
            projectsBacked: 0,
            registeredAt: block.timestamp
        });
        
        isRegistered[msg.sender] = true;
        userCount++;
        
        emit UserRegistered(msg.sender, _username);
    }
    
    /**
     * @dev Create a new crowdfunding project
     */
    function createProject(
        string memory _name,
        string memory _description,
        uint256 _goalAmount,
        string memory _category,
        string memory _imageUrl
    ) external returns (uint256) {
        require(isRegistered[msg.sender], "User not registered");
        require(bytes(_name).length > 0, "Project name required");
        require(_goalAmount > 0, "Goal amount must be greater than 0");
        
        // Deploy new crowdfund contract
        DAOCrowdfund crowdfund = new DAOCrowdfund();
        
        // Deploy new governance token
        GovernanceToken token = new GovernanceToken();
        token.setCrowdfundContract(address(crowdfund));
        
        projectCount++;
        
        projects[projectCount] = Project({
            id: projectCount,
            name: _name,
            description: _description,
            creator: msg.sender,
            crowdfundAddress: address(crowdfund),
            tokenAddress: address(token),
            goalAmount: _goalAmount,
            createdAt: block.timestamp,
            isActive: true,
            category: _category,
            imageUrl: _imageUrl
        });
        
        userProjects[msg.sender].push(projectCount);
        users[msg.sender].projectsCreated++;
        
        emit ProjectCreated(projectCount, msg.sender, _name);
        
        return projectCount;
    }
    
    /**
     * @dev Record contribution to a project
     */
    function recordContribution(uint256 _projectId, uint256 _amount) external {
        require(_projectId > 0 && _projectId <= projectCount, "Invalid project");
        require(isRegistered[msg.sender], "User not registered");
        
        userContributions[msg.sender].push(_projectId);
        users[msg.sender].totalContributed += _amount;
        users[msg.sender].projectsBacked++;
        
        emit ContributionMade(_projectId, msg.sender, _amount);
    }
    
    /**
     * @dev Get project details
     */
    function getProject(uint256 _projectId) 
        external 
        view 
        returns (Project memory) 
    {
        require(_projectId > 0 && _projectId <= projectCount, "Invalid project");
        return projects[_projectId];
    }
    
    /**
     * @dev Get user details
     */
    function getUser(address _userAddress) 
        external 
        view 
        returns (User memory) 
    {
        require(isRegistered[_userAddress], "User not registered");
        return users[_userAddress];
    }
    
    /**
     * @dev Get user's created projects
     */
    function getUserProjects(address _user) 
        external 
        view 
        returns (uint256[] memory) 
    {
        return userProjects[_user];
    }
    
    /**
     * @dev Get user's contributed projects
     */
    function getUserContributions(address _user) 
        external 
        view 
        returns (uint256[] memory) 
    {
        return userContributions[_user];
    }
    
    /**
     * @dev Get all active projects
     */
    function getActiveProjects() 
        external 
        view 
        returns (uint256[] memory) 
    {
        uint256 activeCount = 0;
        
        // Count active projects
        for (uint256 i = 1; i <= projectCount; i++) {
            if (projects[i].isActive) {
                activeCount++;
            }
        }
        
        // Create array of active project IDs
        uint256[] memory activeProjects = new uint256[](activeCount);
        uint256 index = 0;
        
        for (uint256 i = 1; i <= projectCount; i++) {
            if (projects[i].isActive) {
                activeProjects[index] = i;
                index++;
            }
        }
        
        return activeProjects;
    }
    
    /**
     * @dev Toggle project active status
     */
    function toggleProjectStatus(uint256 _projectId) external {
        require(_projectId > 0 && _projectId <= projectCount, "Invalid project");
        require(projects[_projectId].creator == msg.sender, "Only creator can toggle");
        
        projects[_projectId].isActive = !projects[_projectId].isActive;
    }
}
