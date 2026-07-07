const codeHtml = `<span style="color:#5C6370">// SPDX-License-Identifier: MIT
// Contrato: GovernanceDAO — Rifa Beneficente</span>
<span style="color:#C678DD">pragma</span><span style="color:#ABB2BF"> solidity </span><span style="color:#D19A66">^0.8.20</span><span style="color:#ABB2BF">;</span>

<span style="color:#C678DD">contract</span><span style="color:#ABB2BF"> </span><span style="color:#E5C07B">GovernanceDAO</span><span style="color:#ABB2BF"> {</span>
<span style="color:#ABB2BF">  </span><span style="color:#E5C07B">IERC20</span><span style="color:#ABB2BF"> </span><span style="color:#C678DD">public immutable</span><span style="color:#ABB2BF"> govToken;</span>

<span style="color:#ABB2BF">  </span><span style="color:#C678DD">mapping</span><span style="color:#ABB2BF">(</span><span style="color:#E5C07B">uint256</span><span style="color:#ABB2BF"> =&gt; </span><span style="color:#C678DD">mapping</span><span style="color:#ABB2BF">(</span><span style="color:#E5C07B">address</span><span style="color:#ABB2BF"> =&gt; </span><span style="color:#E5C07B">bool</span><span style="color:#ABB2BF">)) </span><span style="color:#C678DD">public</span><span style="color:#ABB2BF"> jaVotou;</span>
<span style="color:#ABB2BF">  </span><span style="color:#C678DD">mapping</span><span style="color:#ABB2BF">(</span><span style="color:#E5C07B">uint256</span><span style="color:#ABB2BF"> =&gt; Proposta) </span><span style="color:#C678DD">public</span><span style="color:#ABB2BF"> propostas;</span>

<span style="color:#ABB2BF">  </span><span style="color:#C678DD">modifier</span><span style="color:#ABB2BF"> </span><span style="color:#61AFEF">apenasDetentores</span><span style="color:#ABB2BF">() {    </span><span style="color:#5C6370">// ① Bloqueio</span>
<span style="color:#ABB2BF">    </span><span style="color:#61AFEF">require</span><span style="color:#ABB2BF">(govToken.</span><span style="color:#61AFEF">balanceOf</span><span style="color:#ABB2BF">(msg.sender) &gt; </span><span style="color:#D19A66">0</span><span style="color:#ABB2BF">,</span>
<span style="color:#ABB2BF">      </span><span style="color:#98C379">"Sem tokens de governanca"</span><span style="color:#ABB2BF">);</span>
<span style="color:#ABB2BF">    _;</span>
<span style="color:#ABB2BF">  }</span>

<span style="color:#ABB2BF">  </span><span style="color:#C678DD">function</span><span style="color:#ABB2BF"> </span><span style="color:#61AFEF">votar</span><span style="color:#ABB2BF">(</span><span style="color:#E5C07B">uint256</span><span style="color:#ABB2BF"> _id, </span><span style="color:#E5C07B">bool</span><span style="color:#ABB2BF"> _apoio)</span>
<span style="color:#ABB2BF">    </span><span style="color:#C678DD">external</span><span style="color:#ABB2BF"> apenasDetentores</span>
<span style="color:#ABB2BF">  {</span>
<span style="color:#ABB2BF">    </span><span style="color:#61AFEF">require</span><span style="color:#ABB2BF">(block.timestamp &lt;= propostas[_id].prazo,</span>
<span style="color:#ABB2BF">      </span><span style="color:#98C379">"Votacao encerrada"</span><span style="color:#ABB2BF">);      </span><span style="color:#5C6370">// ② Prazo</span>
<span style="color:#ABB2BF">    </span><span style="color:#61AFEF">require</span><span style="color:#ABB2BF">(!</span><span style="color:#ABB2BF">jaVotou[_id][msg.sender],</span>
<span style="color:#ABB2BF">      </span><span style="color:#98C379">"Voto duplicado"</span><span style="color:#ABB2BF">);         </span><span style="color:#5C6370">// ③ Anti-fraude</span>

<span style="color:#ABB2BF">    </span><span style="color:#E5C07B">uint256</span><span style="color:#ABB2BF"> peso = govToken.</span><span style="color:#61AFEF">balanceOf</span><span style="color:#ABB2BF">(msg.sender);</span>
<span style="color:#ABB2BF">    jaVotou[_id][msg.sender] = </span><span style="color:#C678DD">true</span><span style="color:#ABB2BF">;</span>

<span style="color:#ABB2BF">    </span><span style="color:#C678DD">if</span><span style="color:#ABB2BF"> (_apoio) propostas[_id].votosAFavor += peso;</span>
<span style="color:#ABB2BF">    </span><span style="color:#C678DD">else</span><span style="color:#ABB2BF">       propostas[_id].votosContra  += peso;</span>
<span style="color:#ABB2BF">  }</span>
<span style="color:#ABB2BF">}</span>`;

export default function Slide06Contrato() {
  return (
    <div className="relative w-screen h-screen overflow-hidden bg-[#040d21]">
      <div className="relative z-10 h-full flex flex-col px-[6vw] pt-[5.5vh] pb-[4.5vh]">
        {/* Header */}
        <div className="mb-[2.5vh]">
          <p
            className="font-body tracking-[0.25em] uppercase mb-[0.8vh]"
            style={{ fontSize: '1.5vw', color: '#38bdf8' }}
          >
            Análise do Smart Contract
          </p>
          <h2
            className="font-display font-bold text-white"
            style={{ fontSize: '3.6vw', lineHeight: 1.1 }}
          >
            Integridade garantida em código
          </h2>
        </div>

        {/* Two-column layout */}
        <div className="flex gap-[2.5vw] flex-1 min-h-0">
          {/* Left — Code block */}
          <div
            className="flex-[6] rounded-[1.2vw] overflow-hidden flex flex-col"
            style={{ border: '1px solid rgba(99,102,241,0.25)' }}
          >
            {/* macOS-style titlebar */}
            <div
              className="flex items-center gap-[0.5vw] px-[1.5vw] py-[1vh] shrink-0"
              style={{
                background: '#161b22',
                borderBottom: '1px solid rgba(255,255,255,0.07)',
              }}
            >
              <div
                className="rounded-full"
                style={{ width: '0.75vw', height: '0.75vw', background: 'rgba(239,68,68,0.65)' }}
              />
              <div
                className="rounded-full"
                style={{ width: '0.75vw', height: '0.75vw', background: 'rgba(234,179,8,0.65)' }}
              />
              <div
                className="rounded-full"
                style={{ width: '0.75vw', height: '0.75vw', background: 'rgba(34,197,94,0.65)' }}
              />
              <span
                className="font-body ml-[1vw]"
                style={{ fontSize: '1.5vw', color: '#64748b' }}
              >
                GovernanceDAO.sol
              </span>
            </div>

            {/* Code */}
            <div
              className="flex-1 px-[1.8vw] py-[2vh] overflow-hidden"
              style={{ background: '#0d1117' }}
            >
              <pre
                style={{
                  fontFamily: 'var(--font-code-family)',
                  fontSize: '1.5vw',
                  lineHeight: 1.62,
                  color: '#abb2bf',
                  margin: 0,
                  whiteSpace: 'pre',
                }}
                dangerouslySetInnerHTML={{ __html: codeHtml }}
              />
            </div>
          </div>

          {/* Right — Annotations */}
          <div className="flex-[4] flex flex-col justify-center gap-[3.5vh]">
            <div
              className="pl-[2vw]"
              style={{ borderLeft: '0.3vw solid #6366f1' }}
            >
              <p
                className="font-display font-bold mb-[0.8vh]"
                style={{ fontSize: '1.85vw', color: '#6366f1' }}
              >
                ① Modifier bloqueia não-membros
              </p>
              <p
                className="font-body"
                style={{ fontSize: '1.6vw', color: '#94a3b8' }}
              >
                Apenas endereços com tokens de governança podem votar. Verificado a cada chamada do contrato.
              </p>
            </div>

            <div
              className="pl-[2vw]"
              style={{ borderLeft: '0.3vw solid #38bdf8' }}
            >
              <p
                className="font-display font-bold mb-[0.8vh]"
                style={{ fontSize: '1.85vw', color: '#38bdf8' }}
              >
                ② Prazo elimina votos tardios
              </p>
              <p
                className="font-body"
                style={{ fontSize: '1.6vw', color: '#94a3b8' }}
              >
                block.timestamp da blockchain impõe o deadline sem depender de nenhum servidor externo.
              </p>
            </div>

            <div
              className="pl-[2vw]"
              style={{ borderLeft: '0.3vw solid #c678dd' }}
            >
              <p
                className="font-display font-bold mb-[0.8vh]"
                style={{ fontSize: '1.85vw', color: '#c678dd' }}
              >
                ③ Mapping previne voto duplo
              </p>
              <p
                className="font-body"
                style={{ fontSize: '1.6vw', color: '#94a3b8' }}
              >
                jaVotou registra cada endereço que já votou. Tentativa de revoto reverte a transação inteira.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
