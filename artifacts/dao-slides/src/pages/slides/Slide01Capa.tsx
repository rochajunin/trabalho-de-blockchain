const base = import.meta.env.BASE_URL;

export default function Slide01Capa() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#040d21]">
      {/* Hero background image */}
      <img
        src={`${base}hero-blockchain.jpg`}
        crossOrigin="anonymous"
        className="absolute inset-0 w-full h-full object-cover"
        alt=""
      />

      {/* Dark directional overlay — heavy on left where text lives */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(105deg, rgba(4,13,33,0.97) 40%, rgba(4,13,33,0.72) 70%, rgba(4,13,33,0.4) 100%)',
        }}
      />

      {/* Top bar */}
      <div className="absolute top-0 left-0 right-0 flex items-start justify-between px-[5vw] pt-[3.5vh]">
        <div>
          <p
            className="font-body tracking-[0.25em] uppercase"
            style={{ fontSize: '1.5vw', color: '#38bdf8' }}
          >
            IFPI · Tópicos Especiais em Computação — Blockchain
          </p>
          <p
            className="font-body mt-[0.4vh]"
            style={{ fontSize: '1.5vw', color: '#64748b' }}
          >
            Prof. Denylson Melo
          </p>
        </div>
        <div
          className="rounded-full px-[1.8vw] py-[0.7vh]"
          style={{
            fontSize: '1.5vw',
            fontFamily: 'var(--font-body-family)',
            color: '#6366f1',
            border: '1px solid rgba(99,102,241,0.4)',
          }}
        >
          Grupo 05
        </div>
      </div>

      {/* Main content — vertically centered, left-aligned */}
      <div className="absolute inset-0 flex flex-col justify-center pl-[5vw]">
        <p
          className="font-body tracking-[0.3em] uppercase mb-[2.5vh]"
          style={{ fontSize: '1.5vw', color: '#38bdf8' }}
        >
          Trabalho 03
        </p>

        <div
          className="font-display font-bold text-white"
          style={{ fontSize: '6.2vw', lineHeight: 1.02 }}
        >
          Sistema de Votação
        </div>
        <div
          className="font-display font-bold"
          style={{ fontSize: '6.2vw', lineHeight: 1.02, color: '#6366f1' }}
        >
          Descentralizado
        </div>

        <div
          className="font-body mt-[3vh]"
          style={{ fontSize: '2.1vw', color: '#94a3b8' }}
        >
          Organização Autônoma Descentralizada · DAO
        </div>
      </div>

      {/* Bottom strip — team members */}
      <div
        className="absolute bottom-0 left-0 right-0 px-[5vw] pb-[4vh] pt-[2.5vh]"
        style={{ borderTop: '1px solid rgba(99,102,241,0.22)' }}
      >
        <p
          className="font-body"
          style={{ fontSize: '1.5vw', color: '#64748b' }}
        >
          Integrantes
        </p>
        <p
          className="font-display font-semibold text-white mt-[0.5vh]"
          style={{ fontSize: '1.9vw' }}
        >
          Elder · Pedro Henrique · José Maria · Luiz Henrique Oresto
        </p>
      </div>
    </div>
  );
}
