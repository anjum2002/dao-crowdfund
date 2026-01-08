const hre = require("hardhat");

async function main() {
  console.log("Deploying DAOCrowdfund contract...");

  const DAOCrowdfund = await hre.ethers.getContractFactory("DAOCrowdfund");
  const daoCrowdfund = await DAOCrowdfund.deploy();

  await daoCrowdfund.waitForDeployment();

  const address = await daoCrowdfund.getAddress();
  console.log("DAOCrowdfund deployed to:", address);

  // Save deployment info
  const fs = require("fs");
  const deploymentInfo = {
    address: address,
    network: hre.network.name,
    deployedAt: new Date().toISOString(),
    deployer: (await hre.ethers.getSigners())[0].address
  };

  fs.writeFileSync(
    "deployment-info.json",
    JSON.stringify(deploymentInfo, null, 2)
  );

  console.log("\nDeployment info saved to deployment-info.json");
  console.log("\nNext steps:");
  console.log("1. Update the contract address in frontend/src/config.js");
  console.log("2. Verify the contract on block explorer (if on testnet/mainnet)");
  console.log("3. Start contributing to the crowdfund!");
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
