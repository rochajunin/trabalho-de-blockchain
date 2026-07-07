const hre = require("hardhat");

async function main() {
  const [deployer] = await hre.ethers.getSigners();

  console.log("Fazendo deploy com a conta:", deployer.address);
  console.log("Saldo:", hre.ethers.formatEther(await hre.ethers.provider.getBalance(deployer.address)), "ETH");

  // 1. Deploy do GovernancaToken
  console.log("\n[1/2] Fazendo deploy do GovernancaToken...");
  const GovernancaToken = await hre.ethers.getContractFactory("GovernancaToken");
  const token = await GovernancaToken.deploy(deployer.address);
  await token.waitForDeployment();
  const tokenAddress = await token.getAddress();
  console.log("GovernancaToken deployado em:", tokenAddress);

  // 2. Deploy da RifaDAO
  console.log("\n[2/2] Fazendo deploy da RifaDAO...");
  const RifaDAO = await hre.ethers.getContractFactory("RifaDAO");
  const dao = await RifaDAO.deploy(tokenAddress, deployer.address);
  await dao.waitForDeployment();
  const daoAddress = await dao.getAddress();
  console.log("RifaDAO deployada em:", daoAddress);

  console.log("\n✅ Deploy concluído!");
  console.log("─────────────────────────────────────────");
  console.log("GovernancaToken:", tokenAddress);
  console.log("RifaDAO:        ", daoAddress);
  console.log("─────────────────────────────────────────");
  console.log("\nSalve esses endereços para o frontend e verificação no Etherscan.");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
