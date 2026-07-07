import { ethers } from "ethers";

// ─── ENDEREÇOS DOS CONTRATOS ────────────────────────────────────────────────
// Cole os endereços após fazer o deploy na Sepolia:

export const CONTRACT_ADDRESS_RIFA =
  "0xC6D890CFD7578a46ce19277E08dD552E6215c959"; // Contrato atualizado com seleção de números

export const CONTRACT_ADDRESS_TOKEN =
  "0x0000000000000000000000000000000000000000"; // COLE O ENDEREÇO DO GovernancaToken AQUI

export const CONTRACT_ADDRESS_DAO =
  "0x0000000000000000000000000000000000000000"; // COLE O ENDEREÇO DA RifaDAO AQUI

// ─── ABIs ───────────────────────────────────────────────────────────────────

export const ABI_RIFA = [
  {"inputs":[{"internalType":"uint256","name":"_precoBilhete","type":"uint256"}],"stateMutability":"nonpayable","type":"constructor"},
  {"inputs":[{"internalType":"address","name":"owner","type":"address"}],"name":"OwnableInvalidOwner","type":"error"},
  {"inputs":[{"internalType":"address","name":"account","type":"address"}],"name":"OwnableUnauthorizedAccount","type":"error"},
  {"anonymous":false,"inputs":[{"indexed":true,"internalType":"address","name":"comprador","type":"address"},{"indexed":false,"internalType":"uint256","name":"numero","type":"uint256"}],"name":"BilheteComprado","type":"event"},
  {"anonymous":false,"inputs":[{"indexed":true,"internalType":"address","name":"previousOwner","type":"address"},{"indexed":true,"internalType":"address","name":"newOwner","type":"address"}],"name":"OwnershipTransferred","type":"event"},
  {"anonymous":false,"inputs":[{"indexed":true,"internalType":"address","name":"vencedor","type":"address"},{"indexed":false,"internalType":"uint256","name":"premioTotal","type":"uint256"}],"name":"RifaSorteada","type":"event"},
  {"anonymous":false,"inputs":[{"indexed":false,"internalType":"bool","name":"status","type":"bool"}],"name":"StatusRifaAlterado","type":"event"},
  {"inputs":[],"name":"MAX_BILHETES","outputs":[{"internalType":"uint256","name":"","type":"uint256"}],"stateMutability":"view","type":"function"},
  {"inputs":[{"internalType":"uint256","name":"","type":"uint256"}],"name":"bilhetes","outputs":[{"internalType":"address","name":"","type":"address"}],"stateMutability":"view","type":"function"},
  {"inputs":[],"name":"bilhetesVendidos","outputs":[{"internalType":"uint256","name":"","type":"uint256"}],"stateMutability":"view","type":"function"},
  {"inputs":[{"internalType":"uint256","name":"numero","type":"uint256"}],"name":"comprarBilhete","outputs":[],"stateMutability":"payable","type":"function"},
  {"inputs":[],"name":"getPremioAtual","outputs":[{"internalType":"uint256","name":"","type":"uint256"}],"stateMutability":"view","type":"function"},
  {"inputs":[],"name":"getTodosOsBilhetes","outputs":[{"internalType":"address[]","name":"","type":"address[]"}],"stateMutability":"view","type":"function"},
  {"inputs":[],"name":"getTotalBilhetes","outputs":[{"internalType":"uint256","name":"","type":"uint256"}],"stateMutability":"view","type":"function"},
  {"inputs":[],"name":"owner","outputs":[{"internalType":"address","name":"","type":"address"}],"stateMutability":"view","type":"function"},
  {"inputs":[],"name":"precoBilhete","outputs":[{"internalType":"uint256","name":"","type":"uint256"}],"stateMutability":"view","type":"function"},
  {"inputs":[],"name":"rifaAtiva","outputs":[{"internalType":"bool","name":"","type":"bool"}],"stateMutability":"view","type":"function"},
  {"inputs":[{"internalType":"uint256","name":"_novoPreco","type":"uint256"}],"name":"setPrecoBilhete","outputs":[],"stateMutability":"nonpayable","type":"function"},
  {"inputs":[{"internalType":"bool","name":"_status","type":"bool"}],"name":"setRifaAtiva","outputs":[],"stateMutability":"nonpayable","type":"function"},
  {"inputs":[],"name":"sortearGanhador","outputs":[],"stateMutability":"nonpayable","type":"function"},
  {"inputs":[{"internalType":"address","name":"newOwner","type":"address"}],"name":"transferOwnership","outputs":[],"stateMutability":"nonpayable","type":"function"}
];

export const ABI_TOKEN = [
  {"inputs":[{"internalType":"address","name":"_dono","type":"address"}],"stateMutability":"nonpayable","type":"constructor"},
  {"inputs":[],"name":"SUPPLY_MAXIMO","outputs":[{"internalType":"uint256","name":"","type":"uint256"}],"stateMutability":"view","type":"function"},
  {"inputs":[{"internalType":"address","name":"account","type":"address"}],"name":"balanceOf","outputs":[{"internalType":"uint256","name":"","type":"uint256"}],"stateMutability":"view","type":"function"},
  {"inputs":[{"internalType":"address","name":"_destinatario","type":"address"},{"internalType":"uint256","name":"_quantidade","type":"uint256"}],"name":"cunhar","outputs":[],"stateMutability":"nonpayable","type":"function"},
  {"inputs":[],"name":"decimals","outputs":[{"internalType":"uint8","name":"","type":"uint8"}],"stateMutability":"view","type":"function"},
  {"inputs":[],"name":"name","outputs":[{"internalType":"string","name":"","type":"string"}],"stateMutability":"view","type":"function"},
  {"inputs":[],"name":"owner","outputs":[{"internalType":"address","name":"","type":"address"}],"stateMutability":"view","type":"function"},
  {"inputs":[],"name":"symbol","outputs":[{"internalType":"string","name":"","type":"string"}],"stateMutability":"view","type":"function"},
  {"inputs":[],"name":"totalSupply","outputs":[{"internalType":"uint256","name":"","type":"uint256"}],"stateMutability":"view","type":"function"},
  {"inputs":[{"internalType":"address","name":"to","type":"address"},{"internalType":"uint256","name":"value","type":"uint256"}],"name":"transfer","outputs":[{"internalType":"bool","name":"","type":"bool"}],"stateMutability":"nonpayable","type":"function"}
];

export const ABI_DAO = [
  {"inputs":[{"internalType":"address","name":"_token","type":"address"},{"internalType":"address","name":"_dono","type":"address"}],"stateMutability":"nonpayable","type":"constructor"},
  {"inputs":[],"name":"MINIMO_PARA_PROPOSTA","outputs":[{"internalType":"uint256","name":"","type":"uint256"}],"stateMutability":"view","type":"function"},
  {"inputs":[],"name":"QUORUM_PERCENTUAL","outputs":[{"internalType":"uint256","name":"","type":"uint256"}],"stateMutability":"view","type":"function"},
  {"inputs":[{"internalType":"string","name":"_descricao","type":"string"},{"internalType":"uint256","name":"_duracaoDias","type":"uint256"}],"name":"criarProposta","outputs":[],"stateMutability":"nonpayable","type":"function"},
  {"inputs":[{"internalType":"uint256","name":"_propostaId","type":"uint256"}],"name":"finalizarProposta","outputs":[],"stateMutability":"nonpayable","type":"function"},
  {"inputs":[{"internalType":"uint256","name":"_id","type":"uint256"}],"name":"getProposta","outputs":[{"components":[{"internalType":"uint256","name":"id","type":"uint256"},{"internalType":"string","name":"descricao","type":"string"},{"internalType":"uint256","name":"votosFavor","type":"uint256"},{"internalType":"uint256","name":"votosContra","type":"uint256"},{"internalType":"uint256","name":"prazoEncerramento","type":"uint256"},{"internalType":"bool","name":"executada","type":"bool"},{"internalType":"enum RifaDAO.StatusProposta","name":"status","type":"uint8"}],"internalType":"struct RifaDAO.Proposta","name":"","type":"tuple"}],"stateMutability":"view","type":"function"},
  {"inputs":[],"name":"getTodasPropostas","outputs":[{"components":[{"internalType":"uint256","name":"id","type":"uint256"},{"internalType":"string","name":"descricao","type":"string"},{"internalType":"uint256","name":"votosFavor","type":"uint256"},{"internalType":"uint256","name":"votosContra","type":"uint256"},{"internalType":"uint256","name":"prazoEncerramento","type":"uint256"},{"internalType":"bool","name":"executada","type":"bool"},{"internalType":"enum RifaDAO.StatusProposta","name":"status","type":"uint8"}],"internalType":"struct RifaDAO.Proposta[]","name":"","type":"tuple[]"}],"stateMutability":"view","type":"function"},
  {"inputs":[{"internalType":"uint256","name":"","type":"uint256"},{"internalType":"address","name":"","type":"address"}],"name":"jaVotou","outputs":[{"internalType":"bool","name":"","type":"bool"}],"stateMutability":"view","type":"function"},
  {"inputs":[],"name":"owner","outputs":[{"internalType":"address","name":"","type":"address"}],"stateMutability":"view","type":"function"},
  {"inputs":[],"name":"token","outputs":[{"internalType":"address","name":"","type":"address"}],"stateMutability":"view","type":"function"},
  {"inputs":[],"name":"totalPropostas","outputs":[{"internalType":"uint256","name":"","type":"uint256"}],"stateMutability":"view","type":"function"},
  {"inputs":[{"internalType":"uint256","name":"_propostaId","type":"uint256"},{"internalType":"address","name":"_votante","type":"address"}],"name":"verificarVoto","outputs":[{"internalType":"bool","name":"","type":"bool"}],"stateMutability":"view","type":"function"},
  {"inputs":[{"internalType":"uint256","name":"_propostaId","type":"uint256"},{"internalType":"bool","name":"_favor","type":"bool"}],"name":"votar","outputs":[],"stateMutability":"nonpayable","type":"function"},
  {"anonymous":false,"inputs":[{"indexed":true,"internalType":"uint256","name":"id","type":"uint256"},{"indexed":false,"internalType":"string","name":"descricao","type":"string"},{"indexed":true,"internalType":"address","name":"criador","type":"address"},{"indexed":false,"internalType":"uint256","name":"prazoEncerramento","type":"uint256"}],"name":"PropostaCriada","type":"event"},
  {"anonymous":false,"inputs":[{"indexed":true,"internalType":"uint256","name":"id","type":"uint256"},{"indexed":false,"internalType":"enum RifaDAO.StatusProposta","name":"status","type":"uint8"},{"indexed":false,"internalType":"uint256","name":"votosFavor","type":"uint256"},{"indexed":false,"internalType":"uint256","name":"votosContra","type":"uint256"}],"name":"PropostaFinalizada","type":"event"},
  {"anonymous":false,"inputs":[{"indexed":true,"internalType":"uint256","name":"propostaId","type":"uint256"},{"indexed":true,"internalType":"address","name":"votante","type":"address"},{"indexed":false,"internalType":"bool","name":"favor","type":"bool"},{"indexed":false,"internalType":"uint256","name":"peso","type":"uint256"}],"name":"VotoRegistrado","type":"event"}
];

// ─── Rede esperada ──────────────────────────────────────────────────────────
export const SEPOLIA_CHAIN_ID = 11155111n; // 0xaa36a7

// ─── Conexão com MetaMask ────────────────────────────────────────────────────

export async function conectarCarteira() {
  if (!window.ethereum) {
    throw new Error("MetaMask não encontrada. Instale a extensão MetaMask para continuar.");
  }

  await window.ethereum.request({ method: "eth_requestAccounts" });

  // Verifica a rede atual
  const chainIdHex = await window.ethereum.request({ method: "eth_chainId" });
  const chainId = BigInt(chainIdHex);

  if (chainId !== SEPOLIA_CHAIN_ID) {
    // Tenta trocar para Sepolia automaticamente
    try {
      await window.ethereum.request({
        method: "wallet_switchEthereumChain",
        params: [{ chainId: "0xaa36a7" }],
      });
    } catch {
      throw new Error(
        "Rede incorreta! Conecte sua MetaMask à rede Sepolia Testnet (chainId 11155111)."
      );
    }
  }

  // Cria o provider APÓS garantir que estamos na rede correta
  const provider = new ethers.BrowserProvider(window.ethereum);
  const signer = await provider.getSigner();
  const endereco = await signer.getAddress();

  return { provider, signer, endereco };
}

export function abreviarEndereco(endereco) {
  return `${endereco.slice(0, 6)}...${endereco.slice(-4)}`;
}

export function formatarEth(wei) {
  return `${ethers.formatEther(wei)} ETH`;
}

export function formatarTokens(wei) {
  return `${parseFloat(ethers.formatEther(wei)).toFixed(0)} GTK`;
}
