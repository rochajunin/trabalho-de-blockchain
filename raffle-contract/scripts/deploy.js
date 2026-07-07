const { ethers } = require("hardhat");

async function main() {
  const [deployer] = await ethers.getSigners();

  console.log("Deployer:", deployer.address);
  console.log("Saldo:", ethers.formatEther(await ethers.provider.getBalance(deployer.address)), "ETH");

  const PRECO_BILHETE = ethers.parseEther("0.001");

  const RifaBeneficente = await ethers.getContractFactory("RifaBeneficente");
  const rifa = await RifaBeneficente.deploy(PRECO_BILHETE);
  await rifa.waitForDeployment();

  const enderecoContrato = await rifa.getAddress();

  console.log("Contrato deployado em:", enderecoContrato);
  console.log("Etherscan: https://sepolia.etherscan.io/address/" + enderecoContrato);
}

main()
  .then(() => process.exit(0))
  .catch((erro) => {
    console.error(erro);
    process.exit(1);
  });
