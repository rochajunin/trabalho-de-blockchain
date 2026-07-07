const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("RifaBeneficente", function () {
  let rifa;
  let owner;
  let participante1;
  let participante2;
  let participante3;

  const PRECO_BILHETE = ethers.parseEther("0.001");

  beforeEach(async function () {
    [owner, participante1, participante2, participante3] =
      await ethers.getSigners();

    const RifaBeneficente = await ethers.getContractFactory("RifaBeneficente");
    rifa = await RifaBeneficente.deploy(PRECO_BILHETE);
    await rifa.waitForDeployment();
  });

  describe("1. Deploy e estado inicial", function () {
    it("Deve definir o deployer como administrador (owner)", async function () {
      expect(await rifa.owner()).to.equal(owner.address);
    });

    it("Deve configurar o preço do bilhete corretamente", async function () {
      expect(await rifa.precoBilhete()).to.equal(PRECO_BILHETE);
    });

    it("Deve iniciar com a rifa ativa", async function () {
      expect(await rifa.rifaAtiva()).to.equal(true);
    });

    it("Deve iniciar com zero bilhetes vendidos", async function () {
      expect(await rifa.getTotalBilhetes()).to.equal(0);
    });

    it("Deve ter MAX_BILHETES igual a 100", async function () {
      expect(await rifa.MAX_BILHETES()).to.equal(100);
    });

    it("Deve rejeitar deploy com preço igual a zero", async function () {
      const RifaBeneficente = await ethers.getContractFactory("RifaBeneficente");
      await expect(RifaBeneficente.deploy(0)).to.be.revertedWith(
        "RifaBeneficente: preco deve ser maior que zero"
      );
    });
  });

  describe("2. comprarBilhete(numero)", function () {
    it("Deve registrar o comprador no número escolhido", async function () {
      await rifa.connect(participante1).comprarBilhete(1, { value: PRECO_BILHETE });

      expect(await rifa.getTotalBilhetes()).to.equal(1);
      expect(await rifa.bilhetes(1)).to.equal(participante1.address);
    });

    it("Deve emitir o evento BilheteComprado com o número", async function () {
      await expect(
        rifa.connect(participante1).comprarBilhete(42, { value: PRECO_BILHETE })
      )
        .to.emit(rifa, "BilheteComprado")
        .withArgs(participante1.address, 42);
    });

    it("Deve acumular o Ether enviado no contrato", async function () {
      await rifa.connect(participante1).comprarBilhete(1, { value: PRECO_BILHETE });
      await rifa.connect(participante2).comprarBilhete(2, { value: PRECO_BILHETE });

      expect(await rifa.getPremioAtual()).to.equal(PRECO_BILHETE * 2n);
    });

    it("Deve permitir múltiplos participantes em números diferentes", async function () {
      await rifa.connect(participante1).comprarBilhete(10, { value: PRECO_BILHETE });
      await rifa.connect(participante2).comprarBilhete(50, { value: PRECO_BILHETE });
      await rifa.connect(participante3).comprarBilhete(99, { value: PRECO_BILHETE });

      expect(await rifa.getTotalBilhetes()).to.equal(3);
      expect(await rifa.bilhetes(10)).to.equal(participante1.address);
      expect(await rifa.bilhetes(50)).to.equal(participante2.address);
      expect(await rifa.bilhetes(99)).to.equal(participante3.address);
    });

    it("Deve rejeitar compra de número já comprado", async function () {
      await rifa.connect(participante1).comprarBilhete(7, { value: PRECO_BILHETE });

      await expect(
        rifa.connect(participante2).comprarBilhete(7, { value: PRECO_BILHETE })
      ).to.be.revertedWith("RifaBeneficente: numero ja comprado");
    });

    it("Deve rejeitar número 0 (inválido)", async function () {
      await expect(
        rifa.connect(participante1).comprarBilhete(0, { value: PRECO_BILHETE })
      ).to.be.revertedWith("RifaBeneficente: numero invalido");
    });

    it("Deve rejeitar número acima de 100 (inválido)", async function () {
      await expect(
        rifa.connect(participante1).comprarBilhete(101, { value: PRECO_BILHETE })
      ).to.be.revertedWith("RifaBeneficente: numero invalido");
    });

    it("Deve aceitar os números extremos válidos: 1 e 100", async function () {
      await rifa.connect(participante1).comprarBilhete(1, { value: PRECO_BILHETE });
      await rifa.connect(participante2).comprarBilhete(100, { value: PRECO_BILHETE });

      expect(await rifa.bilhetes(1)).to.equal(participante1.address);
      expect(await rifa.bilhetes(100)).to.equal(participante2.address);
    });

    it("Deve rejeitar compra com valor inferior ao preço", async function () {
      await expect(
        rifa.connect(participante1).comprarBilhete(1, { value: ethers.parseEther("0.0005") })
      ).to.be.revertedWith(
        "RifaBeneficente: valor enviado diferente do preco do bilhete"
      );
    });

    it("Deve rejeitar compra com valor superior ao preço", async function () {
      await expect(
        rifa.connect(participante1).comprarBilhete(1, { value: ethers.parseEther("0.002") })
      ).to.be.revertedWith(
        "RifaBeneficente: valor enviado diferente do preco do bilhete"
      );
    });

    it("Deve rejeitar compra quando a rifa está fechada", async function () {
      await rifa.connect(owner).setRifaAtiva(false);

      await expect(
        rifa.connect(participante1).comprarBilhete(1, { value: PRECO_BILHETE })
      ).to.be.revertedWith("RifaBeneficente: a rifa nao esta ativa no momento");
    });
  });

  describe("3. getTodosOsBilhetes()", function () {
    it("Deve retornar array de 100 endereços", async function () {
      const todos = await rifa.getTodosOsBilhetes();
      expect(todos.length).to.equal(100);
    });

    it("Deve retornar address(0) para números disponíveis", async function () {
      const todos = await rifa.getTodosOsBilhetes();
      expect(todos[0]).to.equal(ethers.ZeroAddress);
      expect(todos[99]).to.equal(ethers.ZeroAddress);
    });

    it("Deve refletir os compradores nos índices corretos", async function () {
      await rifa.connect(participante1).comprarBilhete(1, { value: PRECO_BILHETE });
      await rifa.connect(participante2).comprarBilhete(100, { value: PRECO_BILHETE });

      const todos = await rifa.getTodosOsBilhetes();
      // número 1 => índice 0; número 100 => índice 99
      expect(todos[0]).to.equal(participante1.address);
      expect(todos[99]).to.equal(participante2.address);
      expect(todos[1]).to.equal(ethers.ZeroAddress);
    });
  });

  describe("4. sortearGanhador()", function () {
    beforeEach(async function () {
      await rifa.connect(participante1).comprarBilhete(10, { value: PRECO_BILHETE });
      await rifa.connect(participante2).comprarBilhete(50, { value: PRECO_BILHETE });
      await rifa.connect(participante3).comprarBilhete(90, { value: PRECO_BILHETE });
    });

    it("Deve transferir todo o saldo para o vencedor", async function () {
      const saldosAntes = {
        p1: await ethers.provider.getBalance(participante1.address),
        p2: await ethers.provider.getBalance(participante2.address),
        p3: await ethers.provider.getBalance(participante3.address),
      };

      await rifa.connect(owner).sortearGanhador();

      expect(await rifa.getPremioAtual()).to.equal(0);

      const saldosDepois = {
        p1: await ethers.provider.getBalance(participante1.address),
        p2: await ethers.provider.getBalance(participante2.address),
        p3: await ethers.provider.getBalance(participante3.address),
      };

      const ganhou =
        saldosDepois.p1 > saldosAntes.p1 ||
        saldosDepois.p2 > saldosAntes.p2 ||
        saldosDepois.p3 > saldosAntes.p3;

      expect(ganhou).to.be.true;
    });

    it("Deve emitir o evento RifaSorteada com o vencedor e o prêmio", async function () {
      const premioEsperado = await rifa.getPremioAtual();

      await expect(rifa.connect(owner).sortearGanhador())
        .to.emit(rifa, "RifaSorteada")
        .withArgs(
          (vencedor) =>
            [
              participante1.address,
              participante2.address,
              participante3.address,
            ].includes(vencedor),
          premioEsperado
        );
    });

    it("Deve resetar todos os bilhetes após o sorteio", async function () {
      await rifa.connect(owner).sortearGanhador();
      expect(await rifa.getTotalBilhetes()).to.equal(0);
      expect(await rifa.bilhetes(10)).to.equal(ethers.ZeroAddress);
      expect(await rifa.bilhetes(50)).to.equal(ethers.ZeroAddress);
      expect(await rifa.bilhetes(90)).to.equal(ethers.ZeroAddress);
    });

    it("Deve rejeitar sorteio sem participantes", async function () {
      const RifaBeneficente = await ethers.getContractFactory("RifaBeneficente");
      const rifaVazia = await RifaBeneficente.deploy(PRECO_BILHETE);
      await rifaVazia.waitForDeployment();

      await expect(
        rifaVazia.connect(owner).sortearGanhador()
      ).to.be.revertedWith(
        "RifaBeneficente: nenhum participante inscrito para sortear"
      );
    });

    it("Deve rejeitar sorteio chamado por não-administrador", async function () {
      await expect(
        rifa.connect(participante1).sortearGanhador()
      ).to.be.revertedWithCustomError(rifa, "OwnableUnauthorizedAccount");
    });
  });

  describe("5. Funções administrativas", function () {
    it("setRifaAtiva: deve permitir fechar a rifa", async function () {
      await rifa.connect(owner).setRifaAtiva(false);
      expect(await rifa.rifaAtiva()).to.equal(false);
    });

    it("setRifaAtiva: deve emitir StatusRifaAlterado", async function () {
      await expect(rifa.connect(owner).setRifaAtiva(false))
        .to.emit(rifa, "StatusRifaAlterado")
        .withArgs(false);
    });

    it("setRifaAtiva: deve rejeitar chamada de não-administrador", async function () {
      await expect(
        rifa.connect(participante1).setRifaAtiva(false)
      ).to.be.revertedWithCustomError(rifa, "OwnableUnauthorizedAccount");
    });

    it("setPrecoBilhete: deve atualizar o preço com a rifa fechada", async function () {
      await rifa.connect(owner).setRifaAtiva(false);
      const novoPreco = ethers.parseEther("0.005");
      await rifa.connect(owner).setPrecoBilhete(novoPreco);
      expect(await rifa.precoBilhete()).to.equal(novoPreco);
    });

    it("setPrecoBilhete: deve rejeitar alteração com rifa aberta", async function () {
      await expect(
        rifa.connect(owner).setPrecoBilhete(ethers.parseEther("0.005"))
      ).to.be.revertedWith(
        "RifaBeneficente: feche a rifa antes de alterar o preco"
      );
    });

    it("setPrecoBilhete: deve rejeitar preço zero", async function () {
      await rifa.connect(owner).setRifaAtiva(false);
      await expect(
        rifa.connect(owner).setPrecoBilhete(0)
      ).to.be.revertedWith(
        "RifaBeneficente: preco deve ser maior que zero"
      );
    });
  });

  describe("6. Funções de leitura", function () {
    it("getTotalBilhetes: deve retornar a contagem correta", async function () {
      await rifa.connect(participante1).comprarBilhete(1, { value: PRECO_BILHETE });
      await rifa.connect(participante2).comprarBilhete(2, { value: PRECO_BILHETE });

      expect(await rifa.getTotalBilhetes()).to.equal(2);
    });

    it("getPremioAtual: deve refletir o acúmulo de bilhetes", async function () {
      await rifa.connect(participante1).comprarBilhete(1, { value: PRECO_BILHETE });
      await rifa.connect(participante2).comprarBilhete(2, { value: PRECO_BILHETE });

      expect(await rifa.getPremioAtual()).to.equal(PRECO_BILHETE * 2n);
    });
  });
});
