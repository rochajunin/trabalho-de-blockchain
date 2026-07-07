export default function Slide07Beneficios() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#040d21]">
      {/* Subtle top gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(99,102,241,0.06) 0%, transparent 45%)',
        }}
      />

      <div className="relative z-10 h-full flex flex-col px-[6vw] pt-[6vh] pb-[5vh]">
        {/* Header */}
        <div className="mb-[4vh]">
          <p
            className="font-body tracking-[0.25em] uppercase mb-[1vh]"
            style={{ fontSize: '1.5vw', color: '#38bdf8' }}
          >
            Benefícios da Descentralização
          </p>
          <h2
            className="font-display font-bold text-white"
            style={{ fontSize: '4vw', lineHeight: 1.1 }}
          >
            Por que blockchain resolve o problema?
          </h2>
        </div>

        {/* 2×2 grid */}
        <div
          className="grid gap-[2vw] flex-1"
          style={{ gridTemplateColumns: 'repeat(2, 1fr)' }}
        >
          {/* Transparência */}
          <div
            className="rounded-[1.5vw] p-[3vw] flex flex-col"
            style={{
              background: 'rgba(99,102,241,0.08)',
              border: '1px solid rgba(99,102,241,0.28)',
            }}
          >
            <h3
              className="font-display font-bold mb-[1.5vh]"
              style={{ fontSize: '2.8vw', color: '#6366f1' }}
            >
              Transparência
            </h3>
            <p
              className="font-body"
              style={{ fontSize: '1.9vw', color: '#94a3b8' }}
            >
              Toda votação é registrada on-chain e verificável por qualquer pessoa no Etherscan, a qualquer momento, para sempre.
            </p>
          </div>

          {/* Segurança */}
          <div
            className="rounded-[1.5vw] p-[3vw] flex flex-col"
            style={{
              background: 'rgba(99,102,241,0.08)',
              border: '1px solid rgba(99,102,241,0.28)',
            }}
          >
            <h3
              className="font-display font-bold mb-[1.5vh]"
              style={{ fontSize: '2.8vw', color: '#6366f1' }}
            >
              Segurança
            </h3>
            <p
              className="font-body"
              style={{ fontSize: '1.9vw', color: '#94a3b8' }}
            >
              As regras estão codificadas no contrato inteligente. Nenhuma autoridade humana pode alterar ou falsificar resultados.
            </p>
          </div>

          {/* Imutabilidade */}
          <div
            className="rounded-[1.5vw] p-[3vw] flex flex-col"
            style={{
              background: 'rgba(56,189,248,0.07)',
              border: '1px solid rgba(56,189,248,0.25)',
            }}
          >
            <h3
              className="font-display font-bold mb-[1.5vh]"
              style={{ fontSize: '2.8vw', color: '#38bdf8' }}
            >
              Imutabilidade
            </h3>
            <p
              className="font-body"
              style={{ fontSize: '1.9vw', color: '#94a3b8' }}
            >
              Resultados aprovados ficam registrados permanentemente. Nenhuma proposta pode ser alterada retroativamente.
            </p>
          </div>

          {/* Descentralização */}
          <div
            className="rounded-[1.5vw] p-[3vw] flex flex-col"
            style={{
              background: 'rgba(56,189,248,0.07)',
              border: '1px solid rgba(56,189,248,0.25)',
            }}
          >
            <h3
              className="font-display font-bold mb-[1.5vh]"
              style={{ fontSize: '2.8vw', color: '#38bdf8' }}
            >
              Descentralização
            </h3>
            <p
              className="font-body"
              style={{ fontSize: '1.9vw', color: '#94a3b8' }}
            >
              Nenhuma entidade central controla o processo. O poder é distribuído entre todos os detentores de tokens.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
