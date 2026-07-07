import { useState, useEffect, useCallback } from "react";
import { ethers } from "ethers";
import {
  CONTRACT_ADDRESS_TOKEN,
  CONTRACT_ADDRESS_DAO,
  ABI_TOKEN,
  ABI_DAO,
  formatarTokens,
} from "../lib/web3";

const STATUS_LABEL = {
  0: "Ativa",
  1: "Aprovada",
  2: "Rejeitada",
};

const daoNaoConfigurado =
  CONTRACT_ADDRESS_DAO === "0x0000000000000000000000000000000000000000";

export default function DAOModule({ signer, endereco, onErro }) {
  const [propostas, setPropostas] = useState([]);
  const [saldoToken, setSaldoToken] = useState(0n);
  const [daoOwner, setDaoOwner] = useState("");
  const [carregando, setCarregando] = useState(true);
  const [descricao, setDescricao] = useState("");
  const [duracao, setDuracao] = useState("3");
  const [criando, setCriando] = useState(false);
  const [votando, setVotando] = useState("");
  const [finalizando, setFinalizando] = useState("");
  const [mensagem, setMensagem] = useState("");
  const [txHash, setTxHash] = useState("");

  const contratoToken = new ethers.Contract(CONTRACT_ADDRESS_TOKEN, ABI_TOKEN, signer);
  const contratoDAO = new ethers.Contract(CONTRACT_ADDRESS_DAO, ABI_DAO, signer);
  const isOwner = daoOwner.toLowerCase() === endereco.toLowerCase();
  const temTokens = saldoToken >= ethers.parseEther("100");

  const carregarDados = useCallback(async () => {
    if (daoNaoConfigurado) { setCarregando(false); return; }
    try {
      setCarregando(true);
      const [todasPropostas, saldo, owner] = await Promise.all([
        contratoDAO.getTodasPropostas(),
        contratoToken.balanceOf(endereco),
        contratoDAO.owner(),
      ]);
      setPropostas([...todasPropostas].reverse());
      setSaldoToken(saldo);
      setDaoOwner(owner);
    } catch (e) {
      onErro("Erro ao carregar dados da DAO: " + (e.reason || e.message));
    } finally {
      setCarregando(false);
    }
  }, [endereco]);

  useEffect(() => { carregarDados(); }, [carregarDados]);

  const criarProposta = async () => {
    if (!descricao.trim() || Number(duracao) < 1) return;
    setCriando(true);
    setMensagem("");
    setTxHash("");
    onErro("");
    try {
      const tx = await contratoDAO.criarProposta(descricao.trim(), BigInt(duracao));
      setMensagem("⏳ Criando proposta...");
      await tx.wait();
      setTxHash(tx.hash);
      setMensagem("✅ Proposta criada com sucesso!");
      setDescricao("");
      setDuracao("3");
      await carregarDados();
    } catch (e) {
      onErro(e.reason || e.message || "Erro ao criar proposta");
    } finally {
      setCriando(false);
    }
  };

  const votar = async (id, favor) => {
    const key = `${id}-${favor}`;
    setVotando(key);
    setMensagem("");
    setTxHash("");
    onErro("");
    try {
      const tx = await contratoDAO.votar(id, favor);
      setMensagem("⏳ Registrando voto...");
      await tx.wait();
      setTxHash(tx.hash);
      setMensagem(`✅ Voto ${favor ? "a favor" : "contra"} registrado!`);
      await carregarDados();
    } catch (e) {
      onErro(e.reason || e.message || "Erro ao votar");
    } finally {
      setVotando("");
    }
  };

  const finalizar = async (id) => {
    setFinalizando(id.toString());
    setMensagem("");
    setTxHash("");
    onErro("");
    try {
      const tx = await contratoDAO.finalizarProposta(id);
      setMensagem("⏳ Finalizando proposta...");
      await tx.wait();
      setTxHash(tx.hash);
      setMensagem("✅ Proposta finalizada!");
      await carregarDados();
    } catch (e) {
      onErro(e.reason || e.message || "Erro ao finalizar proposta");
    } finally {
      setFinalizando("");
    }
  };

  const prazoPassou = (prazo) => Date.now() / 1000 > Number(prazo);

  const formatarPrazo = (prazo) => {
    const date = new Date(Number(prazo) * 1000);
    return date.toLocaleDateString("pt-BR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const totalVotos = (p) => p.votosFavor + p.votosContra;

  const percentFavor = (p) => {
    const total = totalVotos(p);
    if (total === 0n) return 0;
    return Number((p.votosFavor * 100n) / total);
  };

  if (daoNaoConfigurado) {
    return (
      <div className="bg-card border border-amber-500/20 rounded-2xl p-8 text-center">
        <span className="text-4xl mb-4 block">⚙️</span>
        <h3 className="text-lg font-bold text-foreground mb-2">DAO não configurada</h3>
        <p className="text-sm text-muted-foreground mb-4">
          Faça o deploy dos contratos <strong>GovernancaToken</strong> e <strong>RifaDAO</strong> na Sepolia
          e cole os endereços no arquivo <code className="bg-muted px-1.5 py-0.5 rounded text-xs">src/lib/web3.js</code>.
        </p>
        <a
          href="https://github.com/oresto2302/trabalho-02-de-blockchain"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-secondary inline-flex items-center gap-2"
        >
          📂 Ver repositório
        </a>
      </div>
    );
  }

  if (carregando) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="text-center">
          <div className="w-10 h-10 border-2 border-primary/30 border-t-primary rounded-full animate-spin mx-auto mb-4" />
          <p className="text-muted-foreground text-sm">Carregando propostas...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Saldo de tokens */}
      <div className="bg-card border border-border rounded-2xl p-5 flex items-center justify-between card-glow">
        <div>
          <p className="text-xs text-muted-foreground uppercase tracking-wider">Seu saldo de tokens</p>
          <p className="text-2xl font-bold text-foreground mt-1">{formatarTokens(saldoToken)}</p>
          <p className="text-xs text-muted-foreground mt-0.5">
            {temTokens ? "✅ Elegível para criar propostas (≥ 100 GTK)" : "⚠️ Precisa de 100 GTK para criar propostas"}
          </p>
        </div>
        <div className="w-14 h-14 bg-accent/10 rounded-xl flex items-center justify-center text-2xl">
          🪙
        </div>
      </div>

      {/* Notificação de transação */}
      {mensagem && (
        <div className="bg-primary/10 border border-primary/20 rounded-xl px-4 py-3">
          <p className="text-sm text-foreground">{mensagem}</p>
          {txHash && (
            <a
              href={`https://sepolia.etherscan.io/tx/${txHash}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-primary hover:underline mt-1 block"
            >
              Ver transação no Etherscan →
            </a>
          )}
        </div>
      )}

      {/* Criar proposta */}
      {(temTokens || isOwner) && (
        <div className="bg-card border border-border rounded-2xl p-6 card-glow">
          <h2 className="text-lg font-bold text-foreground mb-1 flex items-center gap-2">
            ✏️ Nova Proposta
          </h2>
          <p className="text-sm text-muted-foreground mb-5">
            Crie uma proposta de votação. Todos os membros com GTK poderão votar.
          </p>
          <div className="space-y-3">
            <textarea
              value={descricao}
              onChange={(e) => setDescricao(e.target.value)}
              placeholder="Ex: Aumentar o preço do bilhete para 0.002 ETH..."
              rows={3}
              className="input-field resize-none"
            />
            <div className="flex gap-3">
              <div className="flex-1">
                <label className="text-xs text-muted-foreground mb-1 block">Duração (dias)</label>
                <input
                  type="number"
                  min="1"
                  max="30"
                  value={duracao}
                  onChange={(e) => setDuracao(e.target.value)}
                  className="input-field"
                />
              </div>
              <div className="flex items-end">
                <button
                  onClick={criarProposta}
                  disabled={criando || !descricao.trim() || Number(duracao) < 1}
                  className="btn-primary flex items-center gap-2 h-[46px]"
                >
                  <span className="spinner" style={{ display: criando ? "inline-block" : "none" }} />
                  <span>{criando ? "Criando..." : "Criar Proposta"}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Lista de propostas */}
      <div>
        <h2 className="text-lg font-bold text-foreground mb-4 flex items-center gap-2">
          🗳️ Propostas <span className="text-sm font-normal text-muted-foreground">({propostas.length})</span>
        </h2>

        {propostas.length === 0 ? (
          <div className="bg-card border border-border rounded-2xl p-12 text-center">
            <span className="text-4xl mb-3 block">📭</span>
            <p className="text-muted-foreground">Nenhuma proposta criada ainda.</p>
            <p className="text-xs text-muted-foreground mt-1">Seja o primeiro a criar uma proposta!</p>
          </div>
        ) : (
          <div className="space-y-4">
            {propostas.map((p) => {
              const passou = prazoPassou(p.prazoEncerramento);
              const pct = percentFavor(p);
              const vKey = votando;
              return (
                <div key={p.id.toString()} className="bg-card border border-border rounded-2xl p-6 card-glow">
                  {/* Header da proposta */}
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-xs text-muted-foreground font-mono">
                          #{p.id.toString()}
                        </span>
                        {p.status === 0 && !passou && <span className="badge-active">Votação Aberta</span>}
                        {p.status === 0 && passou && <span className="badge-pending">Aguardando Finalização</span>}
                        {p.status === 1 && <span className="badge-approved">✅ Aprovada</span>}
                        {p.status === 2 && <span className="badge-rejected">❌ Rejeitada</span>}
                      </div>
                      <p className="text-foreground font-medium leading-snug">{p.descricao}</p>
                    </div>
                  </div>

                  {/* Barra de votos */}
                  <div className="mb-4">
                    <div className="flex justify-between text-xs text-muted-foreground mb-1.5">
                      <span>A favor: {formatarTokens(p.votosFavor)}</span>
                      <span>Contra: {formatarTokens(p.votosContra)}</span>
                    </div>
                    <div className="h-2.5 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-emerald-500 to-emerald-400 rounded-full transition-all duration-500"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <div className="flex justify-between text-xs mt-1">
                      <span className="text-emerald-400">{pct}% a favor</span>
                      <span className="text-muted-foreground">
                        Prazo: {formatarPrazo(p.prazoEncerramento)}
                      </span>
                    </div>
                  </div>

                  {/* Ações */}
                  {p.status === 0 && !passou && (
                    <div className="flex gap-3 mt-4">
                      <button
                        onClick={() => votar(p.id, true)}
                        disabled={votando !== "" || !temTokens}
                        className="btn-success flex-1 flex items-center justify-center gap-2"
                      >
                        <span className="spinner" style={{ display: vKey === `${p.id}-true` ? "inline-block" : "none" }} />
                        <span>{vKey === `${p.id}-true` ? "Votando..." : "👍 A Favor"}</span>
                      </button>
                      <button
                        onClick={() => votar(p.id, false)}
                        disabled={votando !== "" || !temTokens}
                        className="btn-danger flex-1 flex items-center justify-center gap-2"
                      >
                        <span className="spinner" style={{ display: vKey === `${p.id}-false` ? "inline-block" : "none" }} />
                        <span>{vKey === `${p.id}-false` ? "Votando..." : "👎 Contra"}</span>
                      </button>
                    </div>
                  )}

                  {p.status === 0 && passou && (
                    <button
                      onClick={() => finalizar(p.id)}
                      disabled={finalizando === p.id.toString()}
                      className="btn-primary w-full flex items-center justify-center gap-2 mt-4"
                    >
                      <span className="spinner" style={{ display: finalizando === p.id.toString() ? "inline-block" : "none" }} />
                      <span>{finalizando === p.id.toString() ? "Finalizando..." : "🔒 Finalizar Votação"}</span>
                    </button>
                  )}

                  {!temTokens && p.status === 0 && !passou && (
                    <p className="text-xs text-muted-foreground text-center mt-3">
                      Você precisa de GTK para votar.
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
