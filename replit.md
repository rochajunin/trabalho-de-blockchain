# RifaDAO — Rifa Beneficente com Governança Descentralizada

Sistema blockchain acadêmico com dois contratos inteligentes em Solidity (rifa on-chain e votação DAO), DApp React integrado via Ethers.js e slides de apresentação — todos rodando na Ethereum Sepolia Testnet.

> **Disciplina:** Tópicos Especiais em Computação — Blockchain | IFPI
> **Professor:** Denylson Melo | **Grupo 05**
> **Integrantes:** Oresto Bacelar Olimpio Neto · Pedro Henrique Feitosa Araújo · José Maria Santos da Rocha Junior

---

## Run & Operate

```bash
# Testes dos contratos Solidity (70 testes)
cd raffle-contract && npx hardhat test

# DApp React (rifa + DAO)
pnpm --filter @workspace/rifa-dapp run dev

# Slides da apresentação
pnpm --filter @workspace/dao-slides run dev

# Validar manifest dos slides
pnpm --filter @workspace/dao-slides run validate-slides

# Deploy Trabalho 02 — RifaBeneficente na Sepolia
cd raffle-contract && npm run deploy:sepolia

# Deploy Trabalho 03 — GovernancaToken + RifaDAO na Sepolia
cd raffle-contract && npm run deploy:dao:sepolia
```

---

## Stack

- **Contratos:** Solidity ^0.8.20, OpenZeppelin ^5.0.0, Hardhat ^2.22.0
- **Testes:** Hardhat + Chai + Ethers.js v6 (70 testes automatizados)
- **DApp:** React 18, Vite 5, Ethers.js v6, MetaMask (BrowserProvider)
- **Slides:** React 18, Vite 5, Tailwind CSS v4, Wouter (roteamento)
- **Monorepo:** pnpm workspaces

---

## Where things live

| O quê | Onde |
|---|---|
| Contratos Solidity | `raffle-contract/contracts/` |
| Testes dos contratos | `raffle-contract/test/` |
| Scripts de deploy | `raffle-contract/scripts/` |
| Config Hardhat | `raffle-contract/hardhat.config.js` |
| DApp (rifa + DAO) | `artifacts/rifa-dapp/src/` |
| Provider Ethers.js | `artifacts/rifa-dapp/src/web3.js` |
| ABIs dos contratos | `artifacts/rifa-dapp/src/abis/` |
| Slides (9 slides) | `artifacts/dao-slides/src/pages/slides/` |
| Manifest dos slides | `artifacts/dao-slides/src/data/slides-manifest.json` |

---

## Architecture decisions

- **Mapping em vez de array para bilhetes** (`mapping(uint256 => address) bilhetes`): evita custo de gas O(n) em leituras e reset. O array `compradores` foi substituído para que o reset dos bilhetes no sorteio seja O(n) previsível sobre MAX_BILHETES fixo (100), não sobre input do usuário.
- **Voto ponderado por saldo GTK em tempo real** (não snapshot): decisão de escopo acadêmico. Em produção, recomenda-se snapshot via `getPriorVotes(address, blockNumber)` para evitar flash loan attacks.
- **`block.prevrandao` para aleatoriedade**: suficiente para fins acadêmicos. Chainlink VRF seria a solução de produção.
- **Finalizarção de proposta é pública** (`external`, sem `onlyOwner`): deliberado — restringir a membros criaria risco de deadlock onde uma proposta aprovada nunca é executada se todos se recusarem a chamar a função.
- **ABIs duplicados no DApp**: os ABIs dos contratos são copiados manualmente para `artifacts/rifa-dapp/src/abis/` após recompilação com `npx hardhat compile`.

---

## Product

**Trabalho 02 — RifaBeneficente:**
Qualquer pessoa pode comprar um bilhete numerado (1–100) enviando ETH. O administrador sorteia o vencedor on-chain, que recebe todo o saldo acumulado automaticamente. Registro imutável e auditável no Etherscan.

**Trabalho 03 — RifaDAO:**
Membros recebem tokens GTK (ERC-20) que concedem poder de voto. Qualquer membro com ≥ 100 GTK cria propostas sobre a rifa. Votação ponderada pelo saldo de tokens, com quórum de 10% e prazo definido em contrato. Resultado calculado e registrado automaticamente pelo smart contract.

---

## User preferences

_Nenhuma preferência explícita registrada até o momento._

---

## Gotchas

- **Recompilar contratos antes de atualizar ABIs no DApp:** após qualquer mudança em `.sol`, rodar `npx hardhat compile` e copiar os artefatos para `artifacts/rifa-dapp/src/abis/`.
- **Variáveis de ambiente dos contratos:** ficam em `raffle-contract/.env` (não na raiz do monorepo). O arquivo `.env.example` documenta as chaves necessárias (`SEPOLIA_RPC_URL`, `PRIVATE_KEY`, `ETHERSCAN_API_KEY`).
- **`tsx` e `wouter` estavam ausentes do catálogo pnpm:** foram adicionados ao `pnpm-workspace.yaml`. Se houver erro de `catalog:` não encontrado, verificar que ambos constam no bloco `catalog:`.
- **`tsconfig.json` dos slides não deve usar `extends`:** o arquivo `../../tsconfig.base.json` não existe na raiz do monorepo — o `tsconfig.json` de `dao-slides` deve ter as `compilerOptions` inline.
- **MetaMask deve estar na Sepolia:** o DApp detecta a rede e solicita troca automática, mas o MetaMask precisa ter ETH de teste disponível em [sepoliafaucet.com](https://sepoliafaucet.com).

---

## Pointers

- Estrutura do monorepo: `pnpm-workspace` skill
- Contratos completos: `raffle-contract/contracts/`
- Documentação técnica completa: `README.md`
