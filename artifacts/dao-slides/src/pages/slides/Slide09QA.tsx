export default function Slide09QA() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#040d21]">
      {/* Decorative gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(315deg, rgba(99,102,241,0.09) 0%, transparent 55%, rgba(56,189,248,0.06) 100%)',
        }}
      />

      <div className="relative z-10 h-full flex flex-col px-[6vw] pt-[6vh] pb-[4vh]">
        {/* Header */}
        <div className="mb-[4.5vh]">
          <p
            className="font-body tracking-[0.25em] uppercase mb-[1vh]"
            style={{ fontSize: '1.5vw', color: '#38bdf8' }}
          >
            Sessão de Dúvidas
          </p>
          <h2
            className="font-display font-bold text-white"
            style={{ fontSize: '4vw', lineHeight: 1.1 }}
          >
            Perguntas e Respostas
          </h2>
        </div>

        {/* 2×2 grid */}
        <div
          className="grid gap-[2vw] flex-1"
          style={{ gridTemplateColumns: 'repeat(2, 1fr)' }}
        >
          {/* Q1 */}
          <div
            className="rounded-[1.5vw] p-[3vw] flex flex-col"
            style={{
              background: 'rgba(99,102,241,0.08)',
              border: '1px solid rgba(99,102,241,0.28)',
            }}
          >
            <div
              className="font-display font-black mb-[2vh]"
              style={{ fontSize: '3.2vw', color: '#6366f1' }}
            >
              01
            </div>
            <p
              className="font-display font-semibold text-white"
              style={{ fontSize: '2vw', lineHeight: 1.3 }}
            >
              Como apenas membros autorizados conseguem votar?
            </p>
          </div>

          {/* Q2 */}
          <div
            className="rounded-[1.5vw] p-[3vw] flex flex-col"
            style={{
              background: 'rgba(99,102,241,0.08)',
              border: '1px solid rgba(99,102,241,0.28)',
            }}
          >
            <div
              className="font-display font-black mb-[2vh]"
              style={{ fontSize: '3.2vw', color: '#6366f1' }}
            >
              02
            </div>
            <p
              className="font-display font-semibold text-white"
              style={{ fontSize: '2vw', lineHeight: 1.3 }}
            >
              O sistema de voto ponderado por tokens é justo para todos os membros?
            </p>
          </div>

          {/* Q3 */}
          <div
            className="rounded-[1.5vw] p-[3vw] flex flex-col"
            style={{
              background: 'rgba(56,189,248,0.07)',
              border: '1px solid rgba(56,189,248,0.25)',
            }}
          >
            <div
              className="font-display font-black mb-[2vh]"
              style={{ fontSize: '3.2vw', color: '#38bdf8' }}
            >
              03
            </div>
            <p
              className="font-display font-semibold text-white"
              style={{ fontSize: '2vw', lineHeight: 1.3 }}
            >
              O que impede um atacante de votar duas vezes com o mesmo endereço?
            </p>
          </div>

          {/* Q4 */}
          <div
            className="rounded-[1.5vw] p-[3vw] flex flex-col"
            style={{
              background: 'rgba(56,189,248,0.07)',
              border: '1px solid rgba(56,189,248,0.25)',
            }}
          >
            <div
              className="font-display font-black mb-[2vh]"
              style={{ fontSize: '3.2vw', color: '#38bdf8' }}
            >
              04
            </div>
            <p
              className="font-display font-semibold text-white"
              style={{ fontSize: '2vw', lineHeight: 1.3 }}
            >
              Quais são os principais riscos de segurança em um smart contract de votação?
            </p>
          </div>
        </div>

        {/* Footer */}
        <div
          className="flex items-center justify-between mt-[3vh] pt-[2.5vh]"
          style={{ borderTop: '1px solid rgba(255,255,255,0.1)' }}
        >
          <p
            className="font-body"
            style={{ fontSize: '1.5vw', color: '#64748b' }}
          >
            IFPI · Tópicos Especiais em Computação — Blockchain · Prof. Denylson Melo
          </p>
          <p
            className="font-body"
            style={{ fontSize: '1.5vw', color: '#64748b' }}
          >
            Grupo 05 · Elder · Pedro Henrique · José Maria · Luiz Henrique Oresto
          </p>
        </div>
      </div>
    </div>
  );
}
