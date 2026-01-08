// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

import "./DAOCrowdfund.sol";

/**
 * @title DAOCrowdfundFactory
 * @dev Factory contract to create multiple independent DAO Crowdfund campaigns
 */
contract DAOCrowdfundFactory {
    
    DAOCrowdfund[] public campaigns;
    mapping(address => DAOCrowdfund[]) public userCampaigns;
    
    event CampaignCreated(address indexed creator, address campaignAddress, uint256 campaignId);
    
    /**
     * @dev Create a new crowdfund campaign
     * @return Address of the newly created campaign
     */
    function createCampaign() external returns (address) {
        DAOCrowdfund newCampaign = new DAOCrowdfund();
        
        campaigns.push(newCampaign);
        userCampaigns[msg.sender].push(newCampaign);
        
        emit CampaignCreated(msg.sender, address(newCampaign), campaigns.length - 1);
        
        return address(newCampaign);
    }
    
    /**
     * @dev Get all campaigns
     */
    function getAllCampaigns() external view returns (DAOCrowdfund[] memory) {
        return campaigns;
    }
    
    /**
     * @dev Get campaigns created by a specific user
     */
    function getUserCampaigns(address user) external view returns (DAOCrowdfund[] memory) {
        return userCampaigns[user];
    }
    
    /**
     * @dev Get total number of campaigns
     */
    function getCampaignCount() external view returns (uint256) {
        return campaigns.length;
    }
}
