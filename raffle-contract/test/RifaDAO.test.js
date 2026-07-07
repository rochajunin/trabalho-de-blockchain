const { expect } = require("chai");
const { ethers } = require("hardhat");
const { time } = require("@nomicfoundation/hardhat-network-helpers");

describe("GovernancaToken", function () {
  let token;
  let owner, addr1, addr2;

  beforeEach(async function () {
    [owner, addr1, addr2] = await ethers.getSigners();
    const GovernancaToken = await ethers.getContractFactory("GovernancaToken");
    token = await GovernancaToken.deploy(owner.address);
  });

  describe("Deploy", function () {
    it("deve ter nome e símbolo corretos", async function () {
      expect(await token.name()).to.equal("GovernancaToken");
      expect(await token.symbol()).to.equal("GTK");
    });

    it("deve cunhar metade do supply para o dono no deploy", async function () {
      const supply = await token.SUPPLY_MAXIMO();
      expect(await token.balanceOf(owner.address)).to.equal(supply / 2n);
    });

    it("deve ter supply máximo de 1.000.000 GTK", async function () {
      const esperado = ethers.parseEther("1000000");
      expect(await token.SUPPLY_MAXIMO()).to.equal(esperado);
    });
  });

  describe("Cunhar tokens", function () {
    it("dono pode cunhar tokens para outro endereço", async function () {
      const quantidade = ethers.parseEther("500");
      await token.cunhar(addr1.address, quantidade);
      expect(await token.balanceOf(addr1.address)).to.equal(quantidade);
    });

    it("não-dono não pode cunhar tokens", async function () {
      await expect(
        token.connect(addr1).cunhar(addr2.address, ethers.parseEther("100"))
      ).to.be.revertedWithCustomError(token, "OwnableUnauthorizedAccount");
    });

    it("não deve cunhar além do supply máximo", async function () {
      // Tenta cunhar mais que o restante disponível (500.001 GTK quando só há 500.000 livres)
      await expect(
        token.cunhar(addr1.address, ethers.parseEther("500001"))
      ).to.be.revertedWith("GovernancaToken: supply maximo atingido");
    });

    it("dono pode transferir tokens para membros", async function () {
      const quantidade = ethers.parseEther("1000");
      await token.transfer(addr1.address, quantidade);
      expect(await token.balanceOf(addr1.address)).to.equal(quantidade);
    });
  });
});

describe("RifaDAO", function () {
  let token, dao;
  let owner, membro1, membro2, semTokens;

  const MINIMO_PROPOSTA = ethers.parseEther("100");
  const UM_DIA = 24 * 60 * 60;

  beforeEach(async function () {
    [owner, membro1, membro2, semTokens] = await ethers.getSigners();

    // Deploy do token
    const GovernancaToken = await ethers.getContractFactory("GovernancaToken");
    token = await GovernancaToken.deploy(owner.address);

    // Deploy da DAO
    const RifaDAO = await ethers.getContractFactory("RifaDAO");
    dao = await RifaDAO.deploy(await token.getAddress(), owner.address);

    // Distribuir tokens para os membros
    await token.transfer(membro1.address, ethers.parseEther("500"));
    await token.transfer(membro2.address, ethers.parseEther("300"));
    // semTokens não recebe nada
  });

  describe("Deploy", function () {
    it("deve configurar o token corretamente", async function () {
      expect(await dao.token()).to.equal(await token.getAddress());
    });

    it("deve iniciar com zero propostas", async function () {
      expect(await dao.totalPropostas()).to.equal(0);
    });

    it("deve ter o mínimo de proposta correto (100 GTK)", async function () {
      expect(await dao.MINIMO_PARA_PROPOSTA()).to.equal(MINIMO_PROPOSTA);
    });

    it("deve ter quórum de 10%", async function () {
      expect(await dao.QUORUM_PERCENTUAL()).to.equal(10);
    });
  });

  describe("criarProposta()", function () {
    it("membro com tokens suficientes pode criar proposta", async function () {
      await expect(
        dao.connect(membro1).criarProposta("Aumentar o preço do bilhete para 0.002 ETH", 3)
      )
        .to.emit(dao, "PropostaCriada")
        .withArgs(0, "Aumentar o preço do bilhete para 0.002 ETH", membro1.address, (await ethers.provider.getBlock("latest")).timestamp + 3 * UM_DIA + 1);
    });

    it("deve incrementar o contador de propostas", async function () {
      await dao.connect(membro1).criarProposta("Proposta 1", 1);
      await dao.connect(membro1).criarProposta("Proposta 2", 2);
      expect(await dao.totalPropostas()).to.equal(2);
    });

    it("endereço sem tokens não pode criar proposta", async function () {
      await expect(
        dao.connect(semTokens).criarProposta("Proposta inválida", 1)
      ).to.be.revertedWith("RifaDAO: saldo insuficiente para criar proposta");
    });

    it("endereço com menos de 100 GTK não pode criar proposta", async function () {
      await token.transfer(semTokens.address, ethers.parseEther("50"));
      await expect(
        dao.connect(semTokens).criarProposta("Proposta inválida", 1)
      ).to.be.revertedWith("RifaDAO: saldo insuficiente para criar proposta");
    });

    it("descrição vazia deve ser rejeitada", async function () {
      await expect(
        dao.connect(membro1).criarProposta("", 1)
      ).to.be.revertedWith("RifaDAO: descricao nao pode ser vazia");
    });

    it("duração zero deve ser rejeitada", async function () {
      await expect(
        dao.connect(membro1).criarProposta("Proposta válida", 0)
      ).to.be.revertedWith("RifaDAO: duracao minima de 1 dia");
    });
  });

  describe("votar()", function () {
    beforeEach(async function () {
      await dao.connect(membro1).criarProposta("Destinar 20% para caridade extra", 3);
    });

    it("membro com tokens pode votar a favor", async function () {
      await expect(dao.connect(membro1).votar(0, true))
        .to.emit(dao, "VotoRegistrado")
        .withArgs(0, membro1.address, true, ethers.parseEther("500"));
    });

    it("membro com tokens pode votar contra", async function () {
      await expect(dao.connect(membro2).votar(0, false))
        .to.emit(dao, "VotoRegistrado")
        .withArgs(0, membro2.address, false, ethers.parseEther("300"));
    });

    it("o peso do voto é o saldo de tokens do votante", async function () {
      await dao.connect(membro1).votar(0, true);
      const proposta = await dao.getProposta(0);
      expect(proposta.votosFavor).to.equal(ethers.parseEther("500"));
    });

    it("não pode votar duas vezes na mesma proposta", async function () {
      await dao.connect(membro1).votar(0, true);
      await expect(
        dao.connect(membro1).votar(0, true)
      ).to.be.revertedWith("RifaDAO: voce ja votou nesta proposta");
    });

    it("endereço sem tokens não pode votar", async function () {
      await expect(
        dao.connect(semTokens).votar(0, true)
      ).to.be.revertedWith("RifaDAO: sem tokens para votar");
    });

    it("não pode votar em proposta inexistente", async function () {
      await expect(
        dao.connect(membro1).votar(99, true)
      ).to.be.revertedWith("RifaDAO: proposta inexistente");
    });

    it("não pode votar após o prazo", async function () {
      await time.increase(4 * UM_DIA);
      await expect(
        dao.connect(membro1).votar(0, true)
      ).to.be.revertedWith("RifaDAO: prazo de votacao encerrado");
    });

    it("verificarVoto retorna true após votar", async function () {
      await dao.connect(membro1).votar(0, true);
      expect(await dao.verificarVoto(0, membro1.address)).to.be.true;
    });

    it("verificarVoto retorna false antes de votar", async function () {
      expect(await dao.verificarVoto(0, membro1.address)).to.be.false;
    });
  });

  describe("finalizarProposta()", function () {
    beforeEach(async function () {
      await dao.connect(membro1).criarProposta("Encerrar a rifa atual", 3);
    });

    it("não pode finalizar antes do prazo", async function () {
      await dao.connect(membro1).votar(0, true);
      await expect(
        dao.finalizarProposta(0)
      ).to.be.revertedWith("RifaDAO: votacao ainda em andamento");
    });

    it("proposta aprovada com quórum e maioria a favor", async function () {
      // membro1 (500 GTK) e membro2 (300 GTK) votam a favor
      // Total supply: 1.000.000 GTK | Quórum: 100.000 GTK | Votos: 800 GTK — abaixo
      // Para atingir quórum precisamos que o owner também vote
      await token.transfer(membro1.address, ethers.parseEther("99500")); // membro1 agora tem 100.000
      await dao.connect(membro1).votar(0, true);

      await time.increase(4 * UM_DIA);

      await expect(dao.finalizarProposta(0))
        .to.emit(dao, "PropostaFinalizada");

      const proposta = await dao.getProposta(0);
      // Verifica que foi executada
      expect(proposta.executada).to.be.true;
    });

    it("proposta rejeitada por falta de quórum", async function () {
      // membro1 tem 500 GTK — muito menos que 10% de 1M
      await dao.connect(membro1).votar(0, true);
      await time.increase(4 * UM_DIA);

      await dao.finalizarProposta(0);
      const proposta = await dao.getProposta(0);
      expect(proposta.status).to.equal(2); // StatusProposta.Rejeitada
    });

    it("proposta rejeitada quando votos contra superam votos a favor", async function () {
      // Para ter quórum: owner tem 999.200 GTK restantes
      // Vamos distribuir para ter quórum mas maioria contra
      await token.transfer(membro2.address, ethers.parseEther("99700")); // membro2: 100.000

      await dao.connect(membro1).votar(0, true);   // 500 a favor
      await dao.connect(membro2).votar(0, false);  // 100.000 contra

      await time.increase(4 * UM_DIA);
      await dao.finalizarProposta(0);

      const proposta = await dao.getProposta(0);
      expect(proposta.status).to.equal(2); // Rejeitada
    });

    it("não pode finalizar proposta duas vezes", async function () {
      await dao.connect(membro1).votar(0, true);
      await time.increase(4 * UM_DIA);
      await dao.finalizarProposta(0);

      await expect(
        dao.finalizarProposta(0)
      ).to.be.revertedWith("RifaDAO: proposta ja finalizada");
    });

    it("não pode finalizar proposta inexistente", async function () {
      await expect(
        dao.finalizarProposta(99)
      ).to.be.revertedWith("RifaDAO: proposta inexistente");
    });
  });

  describe("Funções de leitura", function () {
    it("getProposta retorna os dados corretos", async function () {
      await dao.connect(membro1).criarProposta("Alterar caridade beneficiada", 7);
      const proposta = await dao.getProposta(0);
      expect(proposta.id).to.equal(0);
      expect(proposta.descricao).to.equal("Alterar caridade beneficiada");
      expect(proposta.votosFavor).to.equal(0);
      expect(proposta.votosContra).to.equal(0);
      expect(proposta.executada).to.be.false;
    });

    it("getProposta reverte para ID inválido", async function () {
      await expect(dao.getProposta(0)).to.be.revertedWith("RifaDAO: proposta inexistente");
    });

    it("getTodasPropostas retorna lista vazia inicialmente", async function () {
      const lista = await dao.getTodasPropostas();
      expect(lista.length).to.equal(0);
    });

    it("getTodasPropostas retorna todas as propostas criadas", async function () {
      await dao.connect(membro1).criarProposta("Proposta A", 1);
      await dao.connect(membro1).criarProposta("Proposta B", 2);
      const lista = await dao.getTodasPropostas();
      expect(lista.length).to.equal(2);
      expect(lista[0].descricao).to.equal("Proposta A");
      expect(lista[1].descricao).to.equal("Proposta B");
    });

    it("múltiplos membros podem votar e os votos são acumulados", async function () {
      await dao.connect(membro1).criarProposta("Teste múltiplos votos", 3);
      await dao.connect(membro1).votar(0, true);
      await dao.connect(membro2).votar(0, true);

      const proposta = await dao.getProposta(0);
      expect(proposta.votosFavor).to.equal(
        ethers.parseEther("500") + ethers.parseEther("300")
      );
    });
  });
});
