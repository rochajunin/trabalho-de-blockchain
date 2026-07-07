import { useState, useEffect, useCallback } from "react";
import { ethers } from "ethers";
import { CONTRACT_ADDRESS_RIFA, ABI_RIFA, formatarEth, abreviarEndereco } from "../lib/web3";

const ZERO_ADDRESS = "0x0000000000000000000000000000000000000000";

export default function RifaModule({ signer, endereco, onErro }) {
  const [dados, setDados] = useState(null);
  const [bilhetes, setBilhetes] = useState([]); // array de 100 endereços
  const [carregando, setCarregando] = useState(true);
  const [comprando, setComprando] = useState(false);
  const [sorteando, setSorteando] = useState(false);
  const [numeroSelecionado, setNumeroSelecionado] = useState(null);
  const [confirmando, setConfirmando] = useState(false);
  const [txHash, setTxHash] = useState("");
  const [mensagem, setMensagem] = useState("");
  const [vencedor, setVencedor] = useState(null);

  const contrato = new ethers.Contract(CONTRACT_ADDRESS_RIFA, ABI_RIFA, signer);
  const isOwner = dados?.owner?.toLowerCase() === endereco.toLowerCase();

  const carregarDados = useCallback(async () => {
    try {
      setCarregando(true);

      // Verificação de versão: contrato novo expõe MAX_BILHETES.
      // Se falhar, o endereço aponta para a versão antiga — precisa de redeploy.
      let maxBilhetes;
      try {
        maxBilhetes = await contrato.MAX_BILHETES();
      } catch {
        setDados({ precisaRedeploy: true });
        setCarregando(false);
        return;
      }

      if (Number(maxBilhetes) !== 100) {
        setDados({ precisaRedeploy: true });
        setCarregando(false);
        return;
      }

      const [preco, ativa, totalBilhetes, premio, owner, todosOsBilhetes] = await Promise.all([
        contrato.precoBilhete(),
        contrato.rifaAtiva(),
        contrato.getTotalBilhetes(),
        contrato.getPremioAtual(),
        contrato.owner(),
        contrato.getTodosOsBilhetes(),
      ]);
      setDados({
        preco,
        ativa,
        totalBilhetes: Number(totalBilhetes),
        premio,
        owner,
      });
      setBilhetes(todosOsBilhetes.map((addr) => addr.toLowerCase()));
    } catch (e) {
      if (e.code === "BAD_DATA" || e.message?.includes("BAD_DATA") || e.message?.includes("0x")) {
        onErro(
          "Contrato da Rifa não encontrado nessa rede. Confirme que sua MetaMask está na Sepolia Testnet e que o endereço em web3.js está correto."
        );
      } else {
        onErro("Erro ao carregar dados da Rifa: " + (e.reason || e.message));
      }
    } finally {
      setCarregando(false);
    }
  }, [endereco]);

  useEffect(() => { carregarDados(); }, [carregarDados]);

  // Quando clica num número disponível, abre a confirmação
  const selecionarNumero = (numero) => {
    if (!dados?.ativa) return;
    const idx = numero - 1;
    const dono = bilhetes[idx];
    if (dono && dono !== ZERO_ADDRESS) return; // já comprado
    setNumeroSelecionado(numero);
    setConfirmando(true);
    setMensagem("");
    setTxHash("");
    onErro("");
  };

  const cancelarSelecao = () => {
    setNumeroSelecionado(null);
    setConfirmando(false);
  };

  const comprarBilhete = async () => {
    if (!dados || numeroSelecionado === null) return;
    setComprando(true);
    setMensagem("");
    setTxHash("");
    onErro("");
    try {
      const tx = await contrato.comprarBilhete(numeroSelecionado, { value: dados.preco });
      setMensagem("⏳ Transação enviada, aguardando confirmação...");
      await tx.wait();
      setTxHash(tx.hash);
      setMensagem(`✅ Número ${numeroSelecionado} comprado com sucesso!`);
      setConfirmando(false);
      setNumeroSelecionado(null);
      await carregarDados();
    } catch (e) {
      if (e.reason?.includes("numero ja comprado")) {
        onErro("Esse número já foi comprado por outra pessoa. Escolha outro.");
      } else {
        onErro(e.reason || e.message || "Erro ao comprar bilhete");
      }
      setConfirmando(false);
      setNumeroSelecionado(null);
    } finally {
      setComprando(false);
    }
  };

  const realizarSorteio = async () => {
    setSorteando(true);
    setMensagem("");
    setTxHash("");
    setVencedor(null);
    onErro("");
    try {
      const tx = await contrato.sortearGanhador();
      setMensagem("⏳ Transação enviada — aguardando confirmação na Sepolia (pode demorar 30-60 segundos)...");
      const recibo = await tx.wait();
      setTxHash(tx.hash);

      // Lê o evento RifaSorteada do recibo da transação
      const eventoSorteio = recibo.logs
        .map((log) => {
          try { return contrato.interface.parseLog(log); } catch { return null; }
        })
        .find((ev) => ev?.name === "RifaSorteada");

      if (eventoSorteio) {
        const enderecoVencedor = eventoSorteio.args.vencedor;
        const premioWei = eventoSorteio.args.premioTotal;
        setVencedor({ endereco: enderecoVencedor, premio: premioWei });
        setMensagem("");
      } else {
        setMensagem("🎉 Sorteio realizado com sucesso!");
      }

      await carregarDados();
    } catch (e) {
      onErro(e.reason || e.message || "Erro ao realizar sorteio");
    } finally {
      setSorteando(false);
    }
  };

  // Determina o estado visual de cada número
  const getEstadoNumero = (numero) => {
    const idx = numero - 1;
    const dono = bilhetes[idx];
    if (!dono || dono === ZERO_ADDRESS) return "disponivel";
    if (dono === endereco.toLowerCase()) return "meu";
    return "comprado";
  };

  if (carregando) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="text-center">
          <div className="w-10 h-10 border-2 border-primary/30 border-t-primary rounded-full animate-spin mx-auto mb-4" />
          <p className="text-muted-foreground text-sm">Carregando dados da Rifa...</p>
        </div>
      </div>
    );
  }

  if (!dados) return null;

  // Contrato antigo ainda deployado — guia o usuário pelo processo
  if (dados.precisaRedeploy) {
    return (
      <div className="bg-card border border-amber-500/30 rounded-2xl p-6 space-y-4">
        <div className="flex items-start gap-3">
          <span className="text-2xl">⚠️</span>
          <div>
            <h2 className="text-lg font-bold text-foreground">Contrato precisa ser redeployado</h2>
            <p className="text-sm text-muted-foreground mt-1">
              O contrato da Rifa foi atualizado para suportar a seleção de números, mas o endereço
              configurado ainda aponta para a versão antiga.
            </p>
          </div>
        </div>

        <div className="space-y-3">
          <p className="text-sm font-semibold text-foreground">Para corrigir, siga os passos:</p>

          <div className="flex gap-3 items-start">
            <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/20 text-primary text-xs flex items-center justify-center font-bold">1</span>
            <div>
              <p className="text-sm text-foreground font-medium">Consiga ETH de teste (Sepolia)</p>
              <p className="text-xs text-muted-foreground mb-1">Seu endereço não tinha saldo suficiente para o deploy.</p>
              <a
                href="https://cloud.google.com/application/web3/faucet/ethereum/sepolia"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-primary hover:underline"
              >
                Google Faucet (gratuito) →
              </a>
              <span className="text-xs text-muted-foreground mx-2">ou</span>
              <a
                href="https://sepoliafaucet.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-primary hover:underline"
              >
                Alchemy Faucet →
              </a>
            </div>
          </div>

          <div className="flex gap-3 items-start">
            <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/20 text-primary text-xs flex items-center justify-center font-bold">2</span>
            <div>
              <p className="text-sm text-foreground font-medium">Execute o deploy no terminal</p>
              <code className="block mt-1 text-xs bg-muted rounded-lg px-3 py-2 text-foreground font-mono">
                cd raffle-contract<br />
                npx hardhat run scripts/deploy.js --network sepolia
              </code>
            </div>
          </div>

          <div className="flex gap-3 items-start">
            <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/20 text-primary text-xs flex items-center justify-center font-bold">3</span>
            <div>
              <p className="text-sm text-foreground font-medium">Atualize o endereço do contrato</p>
              <p className="text-xs text-muted-foreground mt-0.5">
                Abra <code className="bg-muted px-1 rounded text-xs">artifacts/rifa-dapp/src/lib/web3.js</code> e cole
                o novo endereço em <code className="bg-muted px-1 rounded text-xs">CONTRACT_ADDRESS_RIFA</code>.
              </p>
            </div>
          </div>

          <div className="flex gap-3 items-start">
            <span className="flex-shrink-0 w-6 h-6 rounded-full bg-primary/20 text-primary text-xs flex items-center justify-center font-bold">4</span>
            <div>
              <p className="text-sm text-foreground font-medium">Reconecte a carteira</p>
              <p className="text-xs text-muted-foreground mt-0.5">
                Recarregue a página e clique em "Conectar MetaMask" novamente.
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Cards de status */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-card border border-border rounded-2xl p-5 card-glow">
          <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Status</p>
          <div className="mt-2">
            {dados.ativa
              ? <span className="badge-active">● Ativa</span>
              : <span className="badge-paused">● Pausada</span>}
          </div>
        </div>

        <div className="bg-card border border-border rounded-2xl p-5 card-glow">
          <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Preço do Bilhete</p>
          <p className="text-2xl font-bold text-foreground mt-1">
            {formatarEth(dados.preco)}
          </p>
        </div>

        <div className="bg-card border border-border rounded-2xl p-5 card-glow">
          <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">Prêmio Acumulado</p>
          <p className="text-2xl font-bold text-primary mt-1">
            {formatarEth(dados.premio)}
          </p>
          <p className="text-xs text-muted-foreground mt-1">{dados.totalBilhetes}/100 bilhetes vendidos</p>
        </div>
      </div>

      {/* Mensagem de feedback */}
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

      {/* Card do vencedor */}
      {vencedor && (
        <div className="bg-card border-2 border-yellow-400/60 rounded-2xl p-6 text-center shadow-lg">
          <div className="text-5xl mb-3">🏆</div>
          <h3 className="text-xl font-bold text-foreground mb-1">Temos um vencedor!</h3>
          <p className="text-sm text-muted-foreground mb-4">
            Sorteio registrado na blockchain — resultado imutável e verificável por qualquer pessoa.
          </p>
          <div className="bg-muted rounded-xl px-4 py-3 mb-3 break-all">
            <p className="text-xs text-muted-foreground mb-1">Endereço do vencedor</p>
            <p className="font-mono text-sm text-foreground font-semibold">{vencedor.endereco}</p>
          </div>
          <p className="text-lg font-bold text-yellow-400 mb-4">
            Prêmio recebido: {formatarEth(vencedor.premio)}
          </p>
          <div className="flex flex-col sm:flex-row gap-2 justify-center">
            <a
              href={`https://sepolia.etherscan.io/tx/${txHash}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary text-sm flex items-center justify-center gap-1"
            >
              📋 Ver transação no Etherscan
            </a>
            <a
              href={`https://sepolia.etherscan.io/address/${vencedor.endereco}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary text-sm flex items-center justify-center gap-1"
            >
              👤 Ver carteira do vencedor
            </a>
          </div>
          <button
            onClick={() => setVencedor(null)}
            className="mt-3 text-xs text-muted-foreground hover:text-foreground underline"
          >
            Fechar
          </button>
        </div>
      )}

      {/* Modal de confirmação */}
      {confirmando && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm px-4">
          <div className="bg-card border border-border rounded-2xl p-6 w-full max-w-sm shadow-2xl">
            <h3 className="text-lg font-bold text-foreground mb-1">Confirmar compra</h3>
            <p className="text-sm text-muted-foreground mb-4">
              Você está prestes a comprar o número{" "}
              <strong className="text-primary text-lg">{numeroSelecionado}</strong>{" "}
              por <strong className="text-foreground">{formatarEth(dados.preco)}</strong>.
            </p>
            <p className="text-xs text-muted-foreground mb-5">
              Essa ação é irreversível. O valor será enviado ao contrato na rede Sepolia.
            </p>
            <div className="flex gap-3">
              <button
                onClick={cancelarSelecao}
                disabled={comprando}
                className="flex-1 btn-secondary"
              >
                Cancelar
              </button>
              <button
                onClick={comprarBilhete}
                disabled={comprando}
                className="flex-1 btn-primary flex items-center justify-center gap-2"
              >
                <span className="spinner" style={{ display: comprando ? "inline-block" : "none" }} />
                <span>{comprando ? "Processando..." : `Comprar #${numeroSelecionado}`}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Grade de números */}
      <div className="bg-card border border-border rounded-2xl p-6 card-glow">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-lg font-bold text-foreground flex items-center gap-2">
              🎟️ Escolha seu número
            </h2>
            <p className="text-sm text-muted-foreground mt-0.5">
              {dados.ativa ? "Clique em um número disponível para comprar." : "A rifa está pausada."}
            </p>
          </div>
          <div className="flex-shrink-0 text-right">
            <p className="text-xs text-muted-foreground">Disponíveis</p>
            <p className="text-xl font-bold text-foreground">{100 - dados.totalBilhetes}</p>
          </div>
        </div>

        {/* Legenda */}
        <div className="flex flex-wrap gap-3 mb-4 text-xs text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <span className="inline-block w-4 h-4 rounded bg-emerald-500/20 border border-emerald-500/40" />
            Disponível
          </span>
          <span className="flex items-center gap-1.5">
            <span className="inline-block w-4 h-4 rounded bg-primary/30 border border-primary/60" />
            Meu bilhete
          </span>
          <span className="flex items-center gap-1.5">
            <span className="inline-block w-4 h-4 rounded bg-destructive/20 border border-destructive/40" />
            Comprado
          </span>
        </div>

        {/* Grid 10×10 */}
        <div className="grid grid-cols-10 gap-1.5">
          {Array.from({ length: 100 }, (_, i) => {
            const numero = i + 1;
            const estado = getEstadoNumero(numero);
            const disponivel = estado === "disponivel" && dados.ativa;

            let classeBtn =
              "aspect-square flex items-center justify-center rounded-lg text-xs font-semibold transition-all duration-150 select-none ";

            if (estado === "meu") {
              classeBtn += "bg-primary/30 border border-primary/60 text-primary cursor-default";
            } else if (estado === "comprado") {
              classeBtn += "bg-destructive/15 border border-destructive/30 text-destructive/60 cursor-not-allowed";
            } else if (disponivel) {
              classeBtn +=
                "bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 hover:bg-emerald-500/25 hover:border-emerald-500/60 hover:scale-110 cursor-pointer active:scale-95";
            } else {
              // disponível mas rifa pausada
              classeBtn += "bg-emerald-500/5 border border-emerald-500/15 text-emerald-400/40 cursor-not-allowed";
            }

            const tooltip =
              estado === "meu"
                ? `Seu bilhete — ${abreviarEndereco(bilhetes[i])}`
                : estado === "comprado"
                ? `Comprado — ${abreviarEndereco(bilhetes[i])}`
                : "Disponível — clique para comprar";

            return (
              <button
                key={numero}
                onClick={() => disponivel && selecionarNumero(numero)}
                disabled={!disponivel}
                title={tooltip}
                className={classeBtn}
              >
                {numero}
              </button>
            );
          })}
        </div>

        {!dados.ativa && (
          <p className="text-xs text-muted-foreground text-center mt-4">
            A rifa está pausada. Aguarde a reabertura para comprar bilhetes.
          </p>
        )}
      </div>

      {/* Painel do administrador */}
      {isOwner && (
        <div className="bg-card border border-primary/20 rounded-2xl p-6">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-base">👑</span>
            <h2 className="text-lg font-bold text-foreground">Painel do Administrador</h2>
            <span className="badge-pending text-xs ml-auto">Owner</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              onClick={realizarSorteio}
              disabled={sorteando || dados.totalBilhetes === 0}
              className="btn-success flex items-center justify-center gap-2"
            >
              <span className="spinner" style={{ display: sorteando ? "inline-block" : "none" }} />
              <span>{sorteando ? "Sorteando..." : "🎲 Realizar Sorteio"}</span>
            </button>

            <a
              href={`https://sepolia.etherscan.io/address/${CONTRACT_ADDRESS_RIFA}#writeContract`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary flex items-center justify-center gap-2 text-center"
            >
              🔧 Gerenciar no Etherscan
            </a>
          </div>

          {dados.totalBilhetes === 0 && (
            <p className="text-xs text-muted-foreground mt-3 text-center">
              Nenhum participante ainda. Aguarde as compras para realizar o sorteio.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
