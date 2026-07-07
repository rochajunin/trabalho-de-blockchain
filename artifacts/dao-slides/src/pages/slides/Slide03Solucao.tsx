export default function Slide03Solucao() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#040d21]">
      {/* Decorative glow top-right */}
      <div
        className="absolute rounded-full"
        style={{
          top: '-8vh',
          right: '-6vw',
          width: '42vw',
          height: '42vw',
          background:
            'radial-gradient(circle, rgba(56,189,248,0.10) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 h-full flex flex-col px-[6vw] pt-[6vh] pb-[5vh]">
        {/* Header */}
        <div className="mb-[4vh]">
          <p
            className="font-body tracking-[0.25em] uppercase mb-[1vh]"
            style={{ fontSize: '1.5vw', color: '#38bdf8' }}
          >
            A Solução
          </p>
          <h2
            className="font-display font-bold text-white"
            style={{ fontSize: '4vw', lineHeight: 1.1 }}
          >
            DApp + DAO — decisões distribuídas
          </h2>
          <p
            className="font-body mt-[1.2vh]"
            style={{ fontSize: '2vw', color: '#94a3b8' }}
          >
            Regras em código, votos imutáveis — nenhuma autoridade central tem controle.
          </p>
        </div>

        {/* 4-step flow */}
        <div className="flex gap-[1.5vw] flex-1 items-stretch">
          {/* Step 1 */}
          <div
            className="flex-1 rounded-[1.5vw] p-[2.5vw] flex flex-col"
            style={{
              background:
                'linear-gradient(145deg, rgba(99,102,241,0.18) 0%, rgba(99,102,241,0.06) 100%)',
              border: '1px solid rgba(99,102,241,0.32)',
            }}
          >
            <div
              className="font-display font-black mb-[2.5vh]"
              style={{ fontSize: '3.8vw', color: '#6366f1' }}
            >
              01
            </div>
            <h3
              className="font-display font-bold text-white mb-[1.5vh]"
              style={{ fontSize: '2.1vw' }}
            >
              Tokens de Governança
            </h3>
            <p
              className="font-body"
              style={{ fontSize: '1.75vw', color: '#94a3b8' }}
            >
              Membros recebem tokens ERC-20 que concedem direito de voto proporcional à sua participação.
            </p>
          </div>

          {/* Connector */}
          <div className="flex items-center">
            <div
              className="font-display font-bold"
              style={{ fontSize: '2.5vw', color: 'rgba(99,102,241,0.4)' }}
            >
              ›
            </div>
          </div>

          {/* Step 2 */}
          <div
            className="flex-1 rounded-[1.5vw] p-[2.5vw] flex flex-col"
            style={{
              background:
                'linear-gradient(145deg, rgba(99,102,241,0.18) 0%, rgba(99,102,241,0.06) 100%)',
              border: '1px solid rgba(99,102,241,0.32)',
            }}
          >
            <div
              className="font-display font-black mb-[2.5vh]"
              style={{ fontSize: '3.8vw', color: '#6366f1' }}
            >
              02
            </div>
            <h3
              className="font-display font-bold text-white mb-[1.5vh]"
              style={{ fontSize: '2.1vw' }}
            >
              Criar Proposta
            </h3>
            <p
              className="font-body"
              style={{ fontSize: '1.75vw', color: '#94a3b8' }}
            >
              Qualquer membro pode submeter uma proposta, registrada permanentemente on-chain com prazo definido.
            </p>
          </div>

          {/* Connector */}
          <div className="flex items-center">
            <div
              className="font-display font-bold"
              style={{ fontSize: '2.5vw', color: 'rgba(99,102,241,0.4)' }}
            >
              ›
            </div>
          </div>

          {/* Step 3 */}
          <div
            className="flex-1 rounded-[1.5vw] p-[2.5vw] flex flex-col"
            style={{
              background:
                'linear-gradient(145deg, rgba(99,102,241,0.18) 0%, rgba(99,102,241,0.06) 100%)',
              border: '1px solid rgba(99,102,241,0.32)',
            }}
          >
            <div
              className="font-display font-black mb-[2.5vh]"
              style={{ fontSize: '3.8vw', color: '#6366f1' }}
            >
              03
            </div>
            <h3
              className="font-display font-bold text-white mb-[1.5vh]"
              style={{ fontSize: '2.1vw' }}
            >
              Votar
            </h3>
            <p
              className="font-body"
              style={{ fontSize: '1.75vw', color: '#94a3b8' }}
            >
              Membros votam dentro do prazo. Cada voto é ponderado pelo saldo de tokens no momento da votação.
            </p>
          </div>

          {/* Connector */}
          <div className="flex items-center">
            <div
              className="font-display font-bold"
              style={{ fontSize: '2.5vw', color: 'rgba(56,189,248,0.4)' }}
            >
              ›
            </div>
          </div>

          {/* Step 4 */}
          <div
            className="flex-1 rounded-[1.5vw] p-[2.5vw] flex flex-col"
            style={{
              background:
                'linear-gradient(145deg, rgba(56,189,248,0.15) 0%, rgba(56,189,248,0.05) 100%)',
              border: '1px solid rgba(56,189,248,0.32)',
            }}
          >
            <div
              className="font-display font-black mb-[2.5vh]"
              style={{ fontSize: '3.8vw', color: '#38bdf8' }}
            >
              04
            </div>
            <h3
              className="font-display font-bold text-white mb-[1.5vh]"
              style={{ fontSize: '2.1vw' }}
            >
              Execução Automática
            </h3>
            <p
              className="font-body"
              style={{ fontSize: '1.75vw', color: '#94a3b8' }}
            >
              O contrato contabiliza e registra o resultado. Sem intervenção humana em nenhuma etapa do processo.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
