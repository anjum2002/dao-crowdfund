const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("DAOCrowdfund", function () {
  let daoCrowdfund;
  let owner;
  let contributor1;
  let contributor2;
  let recipient;

  beforeEach(async function () {
    [owner, contributor1, contributor2, recipient] = await ethers.getSigners();
    
    const DAOCrowdfund = await ethers.getContractFactory("DAOCrowdfund");
    daoCrowdfund = await DAOCrowdfund.deploy();
    await daoCrowdfund.waitForDeployment();
  });

  describe("Contributions", function () {
    it("Should accept contributions", async function () {
      const contributionAmount = ethers.parseEther("1.0");
      
      await daoCrowdfund.connect(contributor1).contribute({ value: contributionAmount });
      
      expect(await daoCrowdfund.contributions(contributor1.address)).to.equal(contributionAmount);
      expect(await daoCrowdfund.totalContributors()).to.equal(1);
      expect(await daoCrowdfund.isContributor(contributor1.address)).to.be.true;
    });

    it("Should reject zero contributions", async function () {
      await expect(
        daoCrowdfund.connect(contributor1).contribute({ value: 0 })
      ).to.be.revertedWith("Contribution must be greater than 0");
    });

    it("Should track multiple contributors", async function () {
      await daoCrowdfund.connect(contributor1).contribute({ value: ethers.parseEther("1.0") });
      await daoCrowdfund.connect(contributor2).contribute({ value: ethers.parseEther("2.0") });
      
      expect(await daoCrowdfund.totalContributors()).to.equal(2);
    });
  });

  describe("Proposals", function () {
    beforeEach(async function () {
      await daoCrowdfund.connect(contributor1).contribute({ value: ethers.parseEther("5.0") });
      await daoCrowdfund.connect(contributor2).contribute({ value: ethers.parseEther("3.0") });
    });

    it("Should allow contributors to create proposals", async function () {
      await daoCrowdfund.connect(contributor1).createProposal(
        recipient.address,
        ethers.parseEther("2.0"),
        "Marketing campaign"
      );
      
      expect(await daoCrowdfund.proposalCount()).to.equal(1);
    });

    it("Should not allow non-contributors to create proposals", async function () {
      const [, , , nonContributor] = await ethers.getSigners();
      
      await expect(
        daoCrowdfund.connect(nonContributor).createProposal(
          recipient.address,
          ethers.parseEther("1.0"),
          "Test proposal"
        )
      ).to.be.revertedWith("Only contributors can call this function");
    });

    it("Should reject proposals with invalid parameters", async function () {
      await expect(
        daoCrowdfund.connect(contributor1).createProposal(
          ethers.ZeroAddress,
          ethers.parseEther("1.0"),
          "Test"
        )
      ).to.be.revertedWith("Invalid recipient address");

      await expect(
        daoCrowdfund.connect(contributor1).createProposal(
          recipient.address,
          0,
          "Test"
        )
      ).to.be.revertedWith("Amount must be greater than 0");
    });
  });

  describe("Voting", function () {
    beforeEach(async function () {
      await daoCrowdfund.connect(contributor1).contribute({ value: ethers.parseEther("5.0") });
      await daoCrowdfund.connect(contributor2).contribute({ value: ethers.parseEther("3.0") });
      
      await daoCrowdfund.connect(contributor1).createProposal(
        recipient.address,
        ethers.parseEther("2.0"),
        "Development costs"
      );
    });

    it("Should allow contributors to vote", async function () {
      await daoCrowdfund.connect(contributor1).vote(1, true);
      
      expect(await daoCrowdfund.hasVoted(1, contributor1.address)).to.be.true;
    });

    it("Should not allow double voting", async function () {
      await daoCrowdfund.connect(contributor1).vote(1, true);
      
      await expect(
        daoCrowdfund.connect(contributor1).vote(1, true)
      ).to.be.revertedWith("Already voted on this proposal");
    });

    it("Should weight votes by contribution amount", async function () {
      await daoCrowdfund.connect(contributor1).vote(1, true);
      await daoCrowdfund.connect(contributor2).vote(1, false);
      
      const proposal = await daoCrowdfund.getProposal(1);
      expect(proposal.yesVotes).to.equal(ethers.parseEther("5.0"));
      expect(proposal.noVotes).to.equal(ethers.parseEther("3.0"));
    });
  });

  describe("Proposal Execution", function () {
    beforeEach(async function () {
      await daoCrowdfund.connect(contributor1).contribute({ value: ethers.parseEther("5.0") });
      await daoCrowdfund.connect(contributor2).contribute({ value: ethers.parseEther("3.0") });
      
      await daoCrowdfund.connect(contributor1).createProposal(
        recipient.address,
        ethers.parseEther("2.0"),
        "Infrastructure upgrade"
      );
    });

    it("Should execute proposal when majority votes YES", async function () {
      await daoCrowdfund.connect(contributor1).vote(1, true);
      await daoCrowdfund.connect(contributor2).vote(1, true);
      
      // Fast forward time past voting period
      await ethers.provider.send("evm_increaseTime", [3 * 24 * 60 * 60 + 1]);
      await ethers.provider.send("evm_mine");
      
      const balanceBefore = await ethers.provider.getBalance(recipient.address);
      await daoCrowdfund.executeProposal(1);
      const balanceAfter = await ethers.provider.getBalance(recipient.address);
      
      expect(balanceAfter - balanceBefore).to.equal(ethers.parseEther("2.0"));
    });

    it("Should not execute proposal when majority votes NO", async function () {
      await daoCrowdfund.connect(contributor1).vote(1, false);
      await daoCrowdfund.connect(contributor2).vote(1, false);
      
      await ethers.provider.send("evm_increaseTime", [3 * 24 * 60 * 60 + 1]);
      await ethers.provider.send("evm_mine");
      
      await expect(
        daoCrowdfund.executeProposal(1)
      ).to.be.revertedWith("Proposal did not pass");
    });

    it("Should not execute before voting period ends", async function () {
      await daoCrowdfund.connect(contributor1).vote(1, true);
      
      await expect(
        daoCrowdfund.executeProposal(1)
      ).to.be.revertedWith("Voting period not ended");
    });
  });
});
