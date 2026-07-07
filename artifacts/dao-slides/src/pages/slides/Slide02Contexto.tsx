export default function Slide02Contexto() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#040d21]">
      {/* Decorative glows */}
      <div
        className="absolute rounded-full"
        style={{
          top: '-15vh',
          right: '-8vw',
          width: '48vw',
          height: '48vw',
          background:
            'radial-gradient(circle, rgba(99,102,241,0.13) 0%, transparent 70%)',
        }}
      />
      <div
        className="absolute rounded-full"
        style={{
          bottom: '-8vh',
          left: '-4vw',
          width: '28vw',
          height: '28vw',
          background:
            'radial-gradient(circle, rgba(56,189,248,0.08) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 h-full flex flex-col px-[6vw] pt-[6vh] pb-[5vh]">
        {/* Header */}
        <div className="mb-[3.5vh]">
          <p
            className="font-body tracking-[0.25em] uppercase mb-[1vh]"
            style={{ fontSize: '1.5vw', color: '#38bdf8' }}
          >
            Contexto e Problema
          </p>
          <h2
            className="font-display font-bold text-white"
            style={{ fontSize: '4vw', lineHeight: 1.1 }}
          >
            O problema da centralização
          </h2>
          <p
            className="font-body mt-[1.5vh]"
            style={{ fontSize: '2vw', color: '#94a3b8', maxWidth: '68vw' }}
          >
            Organizações tradicionais concentram decisões em uma única autoridade — opaca, suscetível a erros e sem participação dos membros.
          </p>
        </div>

        {/* Three problem cards */}
        <div className="flex gap-[2vw] flex-1">
          {/* Card 1 */}
          <div
            className="flex-1 rounded-[1.5vw] p-[3vw] flex flex-col"
            style={{
              background: 'rgba(99,102,241,0.07)',
              border: '1px solid rgba(99,102,241,0.25)',
            }}
          >
            <div
              className="font-display font-black mb-[2vh]"
              style={{ fontSize: '2.8vw', color: '#6366f1' }}
            >
              01
            </div>
            <h3
              className="font-display font-semibold text-white mb-[1.5vh]"
              style={{ fontSize: '2.2vw' }}
            >
              Falta de transparência
            </h3>
            <p
              className="font-body"
              style={{ fontSize: '1.75vw', color: '#94a3b8' }}
            >
              Decisões tomadas sem registro público. Membros externos não conseguem auditar resultados ou questionar o processo.
            </p>
          </div>

          {/* Card 2 */}
          <div
            className="flex-1 rounded-[1.5vw] p-[3vw] flex flex-col"
            style={{
              background: 'rgba(99,102,241,0.07)',
              border: '1px solid rgba(99,102,241,0.25)',
            }}
          >
            <div
              className="font-display font-black mb-[2vh]"
              style={{ fontSize: '2.8vw', color: '#6366f1' }}
            >
              02
            </div>
            <h3
              className="font-display font-semibold text-white mb-[1.5vh]"
              style={{ fontSize: '2.2vw' }}
            >
              Vulnerabilidade a fraudes
            </h3>
            <p
              className="font-body"
              style={{ fontSize: '1.75vw', color: '#94a3b8' }}
            >
              Resultados manipuláveis pelo organizador central. Ausência de mecanismo formal de contestação ou verificação independente.
            </p>
          </div>

          {/* Card 3 */}
          <div
            className="flex-1 rounded-[1.5vw] p-[3vw] flex flex-col"
            style={{
              background: 'rgba(56,189,248,0.06)',
              border: '1px solid rgba(56,189,248,0.28)',
            }}
          >
            <div
              className="font-display font-black mb-[2vh]"
              style={{ fontSize: '2.8vw', color: '#38bdf8' }}
            >
              03
            </div>
            <h3
              className="font-display font-semibold text-white mb-[1.5vh]"
              style={{ fontSize: '2.2vw' }}
            >
              Sem governança coletiva
            </h3>
            <p
              className="font-body"
              style={{ fontSize: '1.75vw', color: '#94a3b8' }}
            >
              Membros sem voz ativa nas decisões da organização. Ausência de protocolo formal de votação ou representação.
            </p>
          </div>
        </div>

        {/* Case study footer */}
        <div
          className="flex items-center gap-[2.5vw] mt-[3vh] pt-[2.5vh]"
          style={{ borderTop: '1px solid rgba(255,255,255,0.1)' }}
        >
          <span
            className="font-body font-medium"
            style={{ fontSize: '1.5vw', color: '#38bdf8' }}
          >
            Caso de uso
          </span>
          <span
            className="font-body text-white"
            style={{ fontSize: '1.8vw' }}
          >
            Rifa beneficente — decisões de governança descentralizadas para arrecadação de fundos comunitários
          </span>
        </div>
      </div>
    </div>
  );
}
