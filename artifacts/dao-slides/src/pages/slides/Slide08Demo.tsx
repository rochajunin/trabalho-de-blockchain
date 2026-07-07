const base = import.meta.env.BASE_URL;

export default function Slide08Demo() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#040d21]">
      {/* Background image */}
      <img
        src={`${base}demo-bg.jpg`}
        crossOrigin="anonymous"
        className="absolute inset-0 w-full h-full object-cover"
        alt=""
      />

      {/* Dark overlay */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(135deg, rgba(4,13,33,0.93) 0%, rgba(4,13,33,0.78) 100%)',
        }}
      />

      {/* Center content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-[10vw]">
        <p
          className="font-body tracking-[0.4em] uppercase mb-[3vh]"
          style={{ fontSize: '1.5vw', color: '#38bdf8' }}
        >
          A seguir
        </p>

        <div
          className="font-display font-bold text-white"
          style={{ fontSize: '7vw', lineHeight: 1.0 }}
        >
          Demonstração
        </div>
        <div
          className="font-display font-bold"
          style={{ fontSize: '7vw', lineHeight: 1.0, color: '#6366f1' }}
        >
          ao vivo
        </div>

        <div
          className="mt-[3vh] mb-[3vh]"
          style={{
            width: '8vw',
            height: '0.2vh',
            background: 'rgba(99,102,241,0.5)',
          }}
        />

        <p
          className="font-body"
          style={{ fontSize: '2.1vw', color: '#94a3b8', maxWidth: '55vw' }}
        >
          Operando a DApp na Sepolia Testnet
        </p>

        {/* 4 steps */}
        <div className="flex gap-[5vw] mt-[5vh]">
          <div className="text-center">
            <div
              className="font-display font-bold text-white mb-[0.5vh]"
              style={{ fontSize: '1.5vw', color: '#6366f1' }}
            >
              01
            </div>
            <p className="font-body text-white" style={{ fontSize: '1.65vw' }}>
              Conexão MetaMask
            </p>
          </div>
          <div className="text-center">
            <div
              className="font-display font-bold mb-[0.5vh]"
              style={{ fontSize: '1.5vw', color: '#6366f1' }}
            >
              02
            </div>
            <p className="font-body text-white" style={{ fontSize: '1.65vw' }}>
              Criar proposta
            </p>
          </div>
          <div className="text-center">
            <div
              className="font-display font-bold mb-[0.5vh]"
              style={{ fontSize: '1.5vw', color: '#6366f1' }}
            >
              03
            </div>
            <p className="font-body text-white" style={{ fontSize: '1.65vw' }}>
              Registrar votos
            </p>
          </div>
          <div className="text-center">
            <div
              className="font-display font-bold mb-[0.5vh]"
              style={{ fontSize: '1.5vw', color: '#6366f1' }}
            >
              04
            </div>
            <p className="font-body text-white" style={{ fontSize: '1.65vw' }}>
              Ver resultado on-chain
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
