# RifaDAO — Sistema de Rifa Beneficente com Governança Descentralizada

Projeto acadêmico desenvolvido em duas etapas para a disciplina **Tópicos Especiais em Computação — Blockchain** do Curso Superior Tecnólogo em Análise e Desenvolvimento de Sistemas do IFPI, sob orientação do **Prof. Denylson Melo**.

- **Trabalho 02** — Contrato de rifa beneficente on-chain com compra de bilhetes, sorteio e administração
- **Trabalho 03** — Sistema de governança DAO com token ERC-20, propostas e votação ponderada

> Todos os contratos estão deployados e verificados na **Ethereum Sepolia Testnet**. O frontend DApp permite interagir com ambos os contratos via MetaMask diretamente no navegador.

---

## Integrantes do Grupo 05

| Nome | Matrícula |
|---|---|
| Oresto Bacelar Olimpio Neto | 2023113TADS0003 |
| Pedro Henrique Feitosa Araújo | 2023113TADS0034 |
| José Maria Santos da Rocha Junior | 2023113TADS0029 |

---

## Stack Tecnológica

| Tecnologia | Versão | Função |
|---|---|---|
| **Solidity** | ^0.8.20 | Linguagem dos contratos inteligentes |
| **OpenZeppelin Contracts** | ^5.0.0 | Padrão ERC-20 (`GovernancaToken`) e controle de acesso (`Ownable`) |
| **Hardhat** | ^2.22.0 | Compilação, testes, scripts de deploy e verificação no Etherscan |
| **Ethers.js** | v6 | Integração frontend ↔ blockchain (via Hardhat Toolbox e DApp) |
| **React + Vite** | 18 / 5 | Interface do DApp |
| **MetaMask** | — | Carteira Web3 para assinar transações no navegador |
| **Alchemy** | — | Provedor de nós RPC para a rede Sepolia |
| **Node.js** | 18+ | Ambiente de execução dos scripts e testes |

---

## Arquitetura dos Contratos

### `RifaBeneficente.sol` — Trabalho 02

Contrato de rifa beneficente com bilhetes numerados de 1 a 100, administração on-chain e sorteio pseudo-aleatório.

#### Variáveis de Estado

```solidity
uint256 public constant MAX_BILHETES = 100;
uint256 public precoBilhete;
bool public rifaAtiva;
uint256 public bilhetesVendidos;
mapping(uint256 => address) public bilhetes; // número → comprador
```

#### Funções

| Função | Visibilidade | Descrição |
|---|---|---|
| `comprarBilhete(uint256 numero)` | `external payable` | Compra um número de 1 a 100 enviando exatamente `precoBilhete` em ETH. Valida: rifa ativa, valor correto, intervalo válido, número disponível. |
| `sortearGanhador()` | `external onlyOwner` | Seleciona o vencedor via `keccak256` com `block.prevrandao` + `block.timestamp`; transfere todo o saldo ao vencedor; reseta todos os bilhetes. |
| `setRifaAtiva(bool _status)` | `external onlyOwner` | Abre ou fecha a rifa. Emite `StatusRifaAlterado`. |
| `setPrecoBilhete(uint256 _novoPreco)` | `external onlyOwner` | Atualiza o preço do bilhete. Só permitido com a rifa fechada. |
| `getTodosOsBilhetes()` | `external view` | Retorna array de 100 endereços (address(0) para números disponíveis). |
| `getTotalBilhetes()` | `external view` | Retorna a quantidade de bilhetes vendidos na rodada atual. |
| `getPremioAtual()` | `external view` | Retorna o saldo total acumulado no contrato em wei. |

#### Eventos

```solidity
event BilheteComprado(address indexed comprador, uint256 indexed numero);
event RifaSorteada(address indexed vencedor, uint256 premioTotal);
event StatusRifaAlterado(bool status);
```

---

### `GovernancaToken.sol` — Trabalho 03

Token ERC-20 de governança (símbolo: **GTK**) que concede direito de voto na DAO.

#### Parâmetros

| Parâmetro | Valor |
|---|---|
| Supply máximo | 1.000.000 GTK |
| Cunhado no deploy | 500.000 GTK → dono |
| Distribuição restante | via `cunhar()` pelo dono |
| Peso do voto | 1 GTK = 1 voto |

#### Funções

| Função | Visibilidade | Descrição |
|---|---|---|
| `constructor(address _dono)` | — | Cunha 50% do supply máximo para o dono no deploy. |
| `cunhar(address _destinatario, uint256 _quantidade)` | `external onlyOwner` | Emite novos tokens para membros. Rejeita se ultrapassar `SUPPLY_MAXIMO`. |

---

### `RifaDAO.sol` — Trabalho 03

Contrato de governança onde detentores de GTK criam e votam em propostas sobre a rifa (preço do bilhete, destino de fundos, encerramento de rodadas, etc.).

#### Estrutura de Dados

```solidity
enum StatusProposta { Ativa, Aprovada, Rejeitada }

struct Proposta {
    uint256 id;
    address criador;
    string descricao;
    uint256 votosAFavor;
    uint256 votosContra;
    uint256 prazo;           // block.timestamp do fim da votação
    StatusProposta status;
}

mapping(uint256 => Proposta) public propostas;
mapping(uint256 => mapping(address => bool)) public jaVotou;
```

#### Funções

| Função | Visibilidade | Descrição |
|---|---|---|
| `criarProposta(string _descricao, uint256 _duracao)` | `external` | Requer ≥ 100 GTK. Registra proposta on-chain com prazo = `block.timestamp + _duracao`. |
| `votar(uint256 _id, bool _apoio)` | `external` | Requer: saldo GTK > 0, prazo ativo, não ter votado antes. Peso = `token.balanceOf(msg.sender)`. |
| `finalizarProposta(uint256 _id)` | `external` | Requer: prazo encerrado, status Ativa. Aprova se quórum ≥ 10% e votos a favor > votos contra; caso contrário, rejeita. |
| `getProposta(uint256 _id)` | `external view` | Retorna dados completos de uma proposta. Reverte para ID inválido. |
| `getTodasPropostas()` | `external view` | Retorna array com todas as propostas criadas. |
| `verificarVoto(uint256 _id, address _votante)` | `external view` | Retorna `true` se o endereço já votou na proposta. |

#### Regras de Governança

| Regra | Valor |
|---|---|
| Mínimo para criar proposta | 100 GTK |
| Quórum | Total de votos ≥ 10% do supply total de GTK |
| Aprovação | Quórum atingido **+** votos a favor > votos contra |
| Rejeição | Quórum não atingido **ou** votos contra ≥ votos a favor |

#### Eventos

```solidity
event PropostaCriada(uint256 indexed id, address indexed criador, string descricao);
event VotoRegistrado(uint256 indexed propostaId, address indexed votante, bool apoio, uint256 peso);
event PropostaFinalizada(uint256 indexed id, StatusProposta status);
```

---

## Mecanismos de Segurança

### Padrão Checks-Effects-Interactions (CEI)
`sortearGanhador()` segue CEI para prevenção de reentrância:
1. **Check** — `require(totalBilhetes > 0)`
2. **Effect** — reseta todos os bilhetes no mapping **antes** de transferir
3. **Interaction** — `(bool ok,) = vencedor.call{value: premio}("")`

### Prevenção de Voto Duplo
`mapping(uint256 => mapping(address => bool)) jaVotou` persiste permanentemente na blockchain. Uma vez marcado como `true`, nenhuma operação pode revertê-lo para aquela proposta.

### Controle de Acesso por Token
Não existe whitelist centralizada — a elegibilidade é verificada em tempo de execução via `token.balanceOf(msg.sender)`. Qualquer transferência de tokens atualiza automaticamente os direitos de voto.

### Prazo On-Chain
O prazo das propostas usa `block.timestamp` — controlado pelos validadores da blockchain, sem dependência de servidor externo. Seguro para prazos em dias (desvio máximo de ±12s por bloco é irrelevante para janelas de 7 dias).

### Pseudo-aleatoriedade com `block.prevrandao`
Utiliza `block.prevrandao` (substituto do deprecated `block.difficulty` pós-Merge) combinado com `block.timestamp` e `bilhetesVendidos`. Suficiente para uso acadêmico; em produção recomenda-se **Chainlink VRF**.

---

## Testes Automatizados

**70 testes passando** executados com Hardhat + Chai.

```bash
cd raffle-contract
npx hardhat test
```

```
RifaBeneficente
  1. Deploy e estado inicial             ✔ 6 testes
  2. comprarBilhete(numero)              ✔ 9 testes
  3. getTodosOsBilhetes()                ✔ 3 testes
  4. sortearGanhador()                   ✔ 5 testes
  5. Funções administrativas             ✔ 7 testes
  6. Funções de leitura                  ✔ 2 testes

GovernancaToken
  Deploy                                 ✔ 3 testes
  Cunhar tokens                          ✔ 4 testes

RifaDAO
  Deploy                                 ✔ 4 testes
  criarProposta()                        ✔ 6 testes
  votar()                                ✔ 9 testes
  finalizarProposta()                    ✔ 6 testes
  Funções de leitura                     ✔ 6 testes

70 passing (3s)
```

---

## Como Executar Localmente

### Pré-requisitos
- Node.js 18+
- Git

### Passos

```bash
# 1. Clone o repositório
git clone https://github.com/oresto2302/trabalho-02-de-blockchain.git
cd trabalho-02-de-blockchain

# 2. Instale as dependências
cd raffle-contract
npm install

# 3. Execute todos os testes
npx hardhat test
```

---

## Deploy na Testnet Sepolia

### 1. Configure as variáveis de ambiente

Crie `raffle-contract/.env` com base no `.env.example`:

```env
SEPOLIA_RPC_URL=https://eth-sepolia.g.alchemy.com/v2/SUA_CHAVE_ALCHEMY
PRIVATE_KEY=sua_chave_privada_sem_prefixo_0x
ETHERSCAN_API_KEY=sua_chave_etherscan
```

> ⚠️ **Nunca use a carteira principal.** Crie uma carteira dedicada para testes.

### 2. Obtenha ETH de teste
Acesse [sepoliafaucet.com](https://sepoliafaucet.com) e solicite ETH de teste.

### 3. Deploy — Trabalho 02 (RifaBeneficente)

```bash
npm run deploy:sepolia
```

### 4. Deploy — Trabalho 03 (GovernancaToken + RifaDAO)

```bash
npm run deploy:dao:sepolia
```

### 5. Verificação no Etherscan

```bash
# RifaBeneficente (preço inicial em wei)
npx hardhat verify --network sepolia ENDERECO_CONTRATO "1000000000000000"

# GovernancaToken (endereço do dono)
npx hardhat verify --network sepolia ENDERECO_TOKEN "ENDERECO_DONO"

# RifaDAO (endereço do token)
npx hardhat verify --network sepolia ENDERECO_DAO "ENDERECO_TOKEN"
```

---

## Contratos na Testnet Sepolia

| Contrato | Endereço | Etherscan |
|---|---|---|
| `RifaBeneficente` | `0x1F9e57F6933C83384a33676DD54cAc08C127cD78` | [Ver ↗](https://sepolia.etherscan.io/address/0x1F9e57F6933C83384a33676DD54cAc08C127cD78) |

---

## Estrutura do Projeto

```
├── raffle-contract/
│   ├── contracts/
│   │   ├── RifaBeneficente.sol      # Trabalho 02 — Rifa on-chain
│   │   ├── GovernancaToken.sol      # Trabalho 03 — Token ERC-20 GTK
│   │   └── RifaDAO.sol              # Trabalho 03 — Votação DAO
│   ├── scripts/
│   │   ├── deploy.js                # Deploy RifaBeneficente → Sepolia
│   │   └── deployDAO.js             # Deploy GovernancaToken + RifaDAO → Sepolia
│   ├── test/
│   │   ├── RifaBeneficente.test.js  # 32 testes — Trabalho 02
│   │   └── RifaDAO.test.js          # 38 testes — Trabalho 03
│   ├── hardhat.config.js
│   ├── package.json
│   └── .env.example
│
├── artifacts/
│   ├── rifa-dapp/                   # DApp React — interface da rifa e DAO
│   │   └── src/
│   │       ├── components/
│   │       │   ├── RifaModule.jsx   # UI de compra de bilhetes e sorteio
│   │       │   └── DAOModule.jsx    # UI de propostas e votação
│   │       └── web3.js              # Configuração do provider Ethers.js
│   └── dao-slides/                  # Slides da apresentação (React + Tailwind)
│       └── src/pages/slides/        # 9 slides da apresentação
│
└── README.md
```

---

## DApp — Interface Web

O DApp permite interagir com todos os contratos diretamente no navegador:

- **Módulo Rifa**: visualização do grid de bilhetes (1–100), compra por número, painel administrativo (sortear, abrir/fechar, ajustar preço) e exibição do ganhador após o sorteio com link para o Etherscan
- **Módulo DAO**: consulta de saldo GTK, criação de propostas, votação ponderada, listagem de todas as propostas com status em tempo real

**Pré-requisito**: MetaMask instalado e configurado na rede **Sepolia**.
