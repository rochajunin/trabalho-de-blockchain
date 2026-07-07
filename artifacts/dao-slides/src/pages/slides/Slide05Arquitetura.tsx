export default function Slide05Arquitetura() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#040d21]">
      {/* Decorative glow */}
      <div
        className="absolute rounded-full"
        style={{
          top: '-5vh',
          right: '-5vw',
          width: '38vw',
          height: '38vw',
          background:
            'radial-gradient(circle, rgba(99,102,241,0.10) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 h-full flex flex-col px-[6vw] pt-[6vh] pb-[5vh]">
        {/* Header */}
        <div className="mb-[4vh]">
          <p
            className="font-body tracking-[0.25em] uppercase mb-[1vh]"
            style={{ fontSize: '1.5vw', color: '#38bdf8' }}
          >
            Arquitetura Técnica
          </p>
          <h2
            className="font-display font-bold text-white"
            style={{ fontSize: '4vw', lineHeight: 1.1 }}
          >
            Stack tecnológico
          </h2>
        </div>

        {/* 3×2 grid */}
        <div
          className="grid gap-[2vw] flex-1"
          style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}
        >
          {/* Solidity */}
          <div
            className="rounded-[1.5vw] p-[2.5vw] flex flex-col justify-between"
            style={{
              background: 'rgba(99,102,241,0.08)',
              border: '1px solid rgba(99,102,241,0.28)',
            }}
          >
            <div>
              <p
                className="font-display font-bold mb-[1.2vh]"
                style={{ fontSize: '2.5vw', color: '#6366f1' }}
              >
                Solidity
              </p>
              <p
                className="font-body"
                style={{ fontSize: '1.7vw', color: '#94a3b8' }}
              >
                Contratos inteligentes — GovernanceDAO e GovernanceToken
              </p>
            </div>
            <p
              className="font-body"
              style={{ fontSize: '1.5vw', color: 'rgba(99,102,241,0.55)' }}
            >
              Smart Contracts
            </p>
          </div>

          {/* OpenZeppelin */}
          <div
            className="rounded-[1.5vw] p-[2.5vw] flex flex-col justify-between"
            style={{
              background: 'rgba(99,102,241,0.08)',
              border: '1px solid rgba(99,102,241,0.28)',
            }}
          >
            <div>
              <p
                className="font-display font-bold mb-[1.2vh]"
                style={{ fontSize: '2.5vw', color: '#6366f1' }}
              >
                OpenZeppelin
              </p>
              <p
                className="font-body"
                style={{ fontSize: '1.7vw', color: '#94a3b8' }}
              >
                Padrões ERC-20 auditados e controles de segurança robustos
              </p>
            </div>
            <p
              className="font-body"
              style={{ fontSize: '1.5vw', color: 'rgba(99,102,241,0.55)' }}
            >
              Segurança
            </p>
          </div>

          {/* Hardhat */}
          <div
            className="rounded-[1.5vw] p-[2.5vw] flex flex-col justify-between"
            style={{
              background: 'rgba(99,102,241,0.08)',
              border: '1px solid rgba(99,102,241,0.28)',
            }}
          >
            <div>
              <p
                className="font-display font-bold mb-[1.2vh]"
                style={{ fontSize: '2.5vw', color: '#6366f1' }}
              >
                Hardhat
              </p>
              <p
                className="font-body"
                style={{ fontSize: '1.7vw', color: '#94a3b8' }}
              >
                Ambiente de desenvolvimento, testes automatizados e deploy na testnet
              </p>
            </div>
            <p
              className="font-body"
              style={{ fontSize: '1.5vw', color: 'rgba(99,102,241,0.55)' }}
            >
              Dev &amp; Testes
            </p>
          </div>

          {/* Ethers.js */}
          <div
            className="rounded-[1.5vw] p-[2.5vw] flex flex-col justify-between"
            style={{
              background: 'rgba(56,189,248,0.07)',
              border: '1px solid rgba(56,189,248,0.25)',
            }}
          >
            <div>
              <p
                className="font-display font-bold mb-[1.2vh]"
                style={{ fontSize: '2.5vw', color: '#38bdf8' }}
              >
                Ethers.js
              </p>
              <p
                className="font-body"
                style={{ fontSize: '1.7vw', color: '#94a3b8' }}
              >
                Integração entre o frontend React e os contratos na blockchain
              </p>
            </div>
            <p
              className="font-body"
              style={{ fontSize: '1.5vw', color: 'rgba(56,189,248,0.5)' }}
            >
              Web3 Integration
            </p>
          </div>

          {/* Alchemy */}
          <div
            className="rounded-[1.5vw] p-[2.5vw] flex flex-col justify-between"
            style={{
              background: 'rgba(56,189,248,0.07)',
              border: '1px solid rgba(56,189,248,0.25)',
            }}
          >
            <div>
              <p
                className="font-display font-bold mb-[1.2vh]"
                style={{ fontSize: '2.5vw', color: '#38bdf8' }}
              >
                Alchemy
              </p>
              <p
                className="font-body"
                style={{ fontSize: '1.7vw', color: '#94a3b8' }}
              >
                Provedor de nós Ethereum — acesso confiável à rede sem nó próprio
              </p>
            </div>
            <p
              className="font-body"
              style={{ fontSize: '1.5vw', color: 'rgba(56,189,248,0.5)' }}
            >
              Node Provider
            </p>
          </div>

          {/* Sepolia */}
          <div
            className="rounded-[1.5vw] p-[2.5vw] flex flex-col justify-between"
            style={{
              background: 'rgba(56,189,248,0.07)',
              border: '1px solid rgba(56,189,248,0.25)',
            }}
          >
            <div>
              <p
                className="font-display font-bold mb-[1.2vh]"
                style={{ fontSize: '2.5vw', color: '#38bdf8' }}
              >
                Sepolia
              </p>
              <p
                className="font-body"
                style={{ fontSize: '1.7vw', color: '#94a3b8' }}
              >
                Testnet Ethereum — ambiente de demonstração idêntico ao mainnet
              </p>
            </div>
            <p
              className="font-body"
              style={{ fontSize: '1.5vw', color: 'rgba(56,189,248,0.5)' }}
            >
              Testnet
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
