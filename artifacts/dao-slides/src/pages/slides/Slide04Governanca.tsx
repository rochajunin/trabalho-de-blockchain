export default function Slide04Governanca() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#040d21]">
      {/* Subtle diagonal gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(135deg, rgba(99,102,241,0.06) 0%, transparent 50%, rgba(56,189,248,0.05) 100%)',
        }}
      />

      <div className="relative z-10 h-full flex flex-col px-[6vw] pt-[6vh] pb-[5vh]">
        {/* Header */}
        <div className="mb-[5vh]">
          <p
            className="font-body tracking-[0.25em] uppercase mb-[1vh]"
            style={{ fontSize: '1.5vw', color: '#38bdf8' }}
          >
            Modelo de Governança
          </p>
          <h2
            className="font-display font-bold text-white"
            style={{ fontSize: '4vw', lineHeight: 1.1 }}
          >
            Governança baseada em tokens
          </h2>
        </div>

        {/* 3-column stats layout */}
        <div className="flex gap-[0] flex-1">
          {/* Column 1 — Elegibilidade */}
          <div className="flex-1 flex flex-col justify-between pr-[4vw]">
            <div>
              <div
                className="font-display font-black"
                style={{ fontSize: '5.5vw', color: '#6366f1', lineHeight: 1 }}
              >
                ERC-20
              </div>
              <h3
                className="font-display font-bold text-white mt-[1.5vh] mb-[2vh]"
                style={{ fontSize: '2.3vw' }}
              >
                Elegibilidade
              </h3>
              <p
                className="font-body"
                style={{ fontSize: '1.9vw', color: '#94a3b8' }}
              >
                Apenas portadores de tokens de governança ERC-20 podem criar propostas e registrar votos on-chain.
              </p>
            </div>
            <div
              className="pt-[2.5vh]"
              style={{ borderTop: '1px solid rgba(99,102,241,0.35)' }}
            >
              <p
                className="font-body font-medium"
                style={{ fontSize: '1.6vw', color: '#6366f1' }}
              >
                Requisito: saldo &gt; 0 token
              </p>
            </div>
          </div>

          {/* Vertical divider */}
          <div
            className="w-px self-stretch"
            style={{ background: 'rgba(255,255,255,0.1)' }}
          />

          {/* Column 2 — Prazo */}
          <div className="flex-1 flex flex-col justify-between px-[4vw]">
            <div>
              <div
                className="font-display font-black"
                style={{ fontSize: '5.5vw', color: '#6366f1', lineHeight: 1 }}
              >
                7 dias
              </div>
              <h3
                className="font-display font-bold text-white mt-[1.5vh] mb-[2vh]"
                style={{ fontSize: '2.3vw' }}
              >
                Prazo de Votação
              </h3>
              <p
                className="font-body"
                style={{ fontSize: '1.9vw', color: '#94a3b8' }}
              >
                Cada proposta tem 7 dias corridos para receber votos. O prazo é gravado no contrato — imutável e auditável.
              </p>
            </div>
            <div
              className="pt-[2.5vh]"
              style={{ borderTop: '1px solid rgba(99,102,241,0.35)' }}
            >
              <p
                className="font-body font-medium"
                style={{ fontSize: '1.6vw', color: '#6366f1' }}
              >
                Controlado via block.timestamp
              </p>
            </div>
          </div>

          {/* Vertical divider */}
          <div
            className="w-px self-stretch"
            style={{ background: 'rgba(255,255,255,0.1)' }}
          />

          {/* Column 3 — Aprovação */}
          <div className="flex-1 flex flex-col justify-between pl-[4vw]">
            <div>
              <div
                className="font-display font-black"
                style={{ fontSize: '5.5vw', color: '#38bdf8', lineHeight: 1 }}
              >
                &gt; 50%
              </div>
              <h3
                className="font-display font-bold text-white mt-[1.5vh] mb-[2vh]"
                style={{ fontSize: '2.3vw' }}
              >
                Aprovação
              </h3>
              <p
                className="font-body"
                style={{ fontSize: '1.9vw', color: '#94a3b8' }}
              >
                Maioria simples dos votos ponderados pelo saldo de tokens. Quórum definido pelo total de votos participantes.
              </p>
            </div>
            <div
              className="pt-[2.5vh]"
              style={{ borderTop: '1px solid rgba(56,189,248,0.35)' }}
            >
              <p
                className="font-body font-medium"
                style={{ fontSize: '1.6vw', color: '#38bdf8' }}
              >
                1 token = 1 voto ponderado
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
