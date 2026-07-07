import { useState, useCallback } from "react";
import { conectarCarteira, abreviarEndereco } from "./lib/web3";
import RifaModule from "./components/RifaModule";
import DAOModule from "./components/DAOModule";

export default function App() {
  const [signer, setSigner] = useState(null);
  const [endereco, setEndereco] = useState("");
  const [conectando, setConectando] = useState(false);
  const [erro, setErro] = useState("");
  const [tab, setTab] = useState("rifa");

  const conectar = useCallback(async () => {
    setConectando(true);
    setErro("");
    try {
      const { signer, endereco } = await conectarCarteira();
      setSigner(signer);
      setEndereco(endereco);

      if (window.ethereum) {
        window.ethereum.on("accountsChanged", (accounts) => {
          if (accounts.length === 0) {
            setSigner(null);
            setEndereco("");
          } else {
            setEndereco(accounts[0]);
          }
        });
      }
    } catch (e) {
      setErro(e.message || "Erro ao conectar carteira");
    } finally {
      setConectando(false);
    }
  }, []);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center">
              <span className="text-lg">🎟️</span>
            </div>
            <div>
              <h1 className="font-bold text-foreground leading-none">RifaDAO</h1>
              <p className="text-xs text-muted-foreground">Blockchain · Sepolia</p>
            </div>
          </div>

          {endereco ? (
            <div className="flex items-center gap-2 bg-primary/10 border border-primary/20 rounded-xl px-4 py-2">
              <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-sm font-mono text-primary">
                {abreviarEndereco(endereco)}
              </span>
            </div>
          ) : (
            <button
              onClick={conectar}
              disabled={conectando}
              className="btn-primary flex items-center gap-2 !py-2 !px-4"
            >
              <span className="spinner" style={{ display: conectando ? "inline-block" : "none" }} />
              <span style={{ display: conectando ? "none" : "inline" }}>🦊</span>
              <span>{conectando ? "Conectando..." : "Conectar MetaMask"}</span>
            </button>
          )}
        </div>
      </header>

      {/* Alert de erro */}
      {erro && (
        <div className="max-w-5xl mx-auto px-4 mt-4">
          <div className="bg-destructive/10 border border-destructive/30 rounded-xl px-4 py-3 flex items-start gap-3">
            <span className="text-lg">⚠️</span>
            <div className="flex-1 min-w-0">
              <p className="text-sm text-destructive-foreground font-medium">Erro</p>
              <p className="text-sm text-muted-foreground mt-0.5">{erro}</p>
            </div>
            <button onClick={() => setErro("")} className="text-muted-foreground hover:text-foreground text-lg leading-none">×</button>
          </div>
        </div>
      )}

      {/* Sem carteira */}
      {!endereco && !conectando && (
        <div className="max-w-5xl mx-auto px-4 py-20 text-center">
          <div className="w-20 h-20 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <span className="text-4xl">🔗</span>
          </div>
          <h2 className="text-2xl font-bold text-foreground mb-2">
            Conecte sua carteira
          </h2>
          <p className="text-muted-foreground mb-8 max-w-md mx-auto">
            Para interagir com a Rifa Beneficente e votar nas propostas da DAO,
            conecte sua MetaMask à rede Sepolia.
          </p>
          <button onClick={conectar} className="btn-primary inline-flex items-center gap-2">
            <span>🦊</span> Conectar MetaMask
          </button>
          <p className="text-xs text-muted-foreground mt-4">
            Certifique-se de estar na rede <strong>Sepolia Testnet</strong>
          </p>
        </div>
      )}

      {/* App principal */}
      {endereco && signer && (
        <main className="max-w-5xl mx-auto px-4 py-6">
          {/* Tabs */}
          <div className="flex gap-2 mb-6 bg-card border border-border rounded-xl p-1.5 w-fit">
            <button
              onClick={() => setTab("rifa")}
              className={`px-5 py-2 rounded-lg text-sm font-semibold transition-all duration-150 flex items-center gap-2 ${
                tab === "rifa"
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              🎟️ Rifa Beneficente
            </button>
            <button
              onClick={() => setTab("dao")}
              className={`px-5 py-2 rounded-lg text-sm font-semibold transition-all duration-150 flex items-center gap-2 ${
                tab === "dao"
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              🗳️ Votação DAO
            </button>
          </div>

          {tab === "rifa" && <RifaModule signer={signer} endereco={endereco} onErro={setErro} />}
          {tab === "dao" && <DAOModule signer={signer} endereco={endereco} onErro={setErro} />}
        </main>
      )}

      {/* Footer */}
      <footer className="border-t border-border mt-16 py-6 text-center">
        <p className="text-xs text-muted-foreground">
          Trabalho 04 — Blockchain · IFPI · Prof. Denylson Melo
        </p>
      </footer>
    </div>
  );
}
