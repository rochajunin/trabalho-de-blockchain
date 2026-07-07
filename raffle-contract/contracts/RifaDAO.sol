// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/access/Ownable.sol";
import "./GovernancaToken.sol";

/**
 * @title RifaDAO
 * @notice DAO de governança da Rifa Beneficente.
 *         Membros com tokens GTK podem criar propostas e votar em decisões
 *         como: alterar o preço do bilhete, destinar recursos, encerrar a rifa, etc.
 * @dev Usa o token GovernancaToken (GTK) como peso de voto.
 */
contract RifaDAO is Ownable {

    /// @notice Token de governança usado para verificar elegibilidade e peso do voto
    GovernancaToken public token;

    /// @notice Mínimo de tokens para criar uma proposta (100 GTK)
    uint256 public constant MINIMO_PARA_PROPOSTA = 100 * 10 ** 18;

    /// @notice Quórum mínimo: % do total supply que deve votar (10%)
    uint256 public constant QUORUM_PERCENTUAL = 10;

    /// @notice Contador de propostas criadas
    uint256 public totalPropostas;

    /// @dev Possíveis estados de uma proposta
    enum StatusProposta { Ativa, Aprovada, Rejeitada }

    /// @dev Estrutura de dados de uma proposta
    struct Proposta {
        uint256 id;
        string descricao;
        uint256 votosFavor;
        uint256 votosContra;
        uint256 prazoEncerramento; // timestamp Unix
        bool executada;
        StatusProposta status;
    }

    /// @notice Mapa de propostas por ID
    mapping(uint256 => Proposta) public propostas;

    /// @dev Registra se um endereço já votou em determinada proposta
    /// proposalId => voter => voted
    mapping(uint256 => mapping(address => bool)) public jaVotou;

    // ─── Eventos ───────────────────────────────────────────────────────────────

    event PropostaCriada(
        uint256 indexed id,
        string descricao,
        address indexed criador,
        uint256 prazoEncerramento
    );

    event VotoRegistrado(
        uint256 indexed propostaId,
        address indexed votante,
        bool favor,
        uint256 peso
    );

    event PropostaFinalizada(
        uint256 indexed id,
        StatusProposta status,
        uint256 votosFavor,
        uint256 votosContra
    );

    // ─── Constructor ───────────────────────────────────────────────────────────

    /**
     * @param _token Endereço do contrato GovernancaToken
     * @param _dono  Endereço do administrador inicial da DAO
     */
    constructor(address _token, address _dono) Ownable(_dono) {
        require(_token != address(0), "RifaDAO: endereco do token invalido");
        token = GovernancaToken(_token);
    }

    // ─── Funções principais ────────────────────────────────────────────────────

    /**
     * @notice Cria uma nova proposta de votação
     * @param _descricao  Texto descrevendo o que está sendo votado
     * @param _duracaoDias Quantos dias a votação ficará aberta (mínimo 1)
     */
    function criarProposta(string calldata _descricao, uint256 _duracaoDias) external {
        require(
            token.balanceOf(msg.sender) >= MINIMO_PARA_PROPOSTA,
            "RifaDAO: saldo insuficiente para criar proposta"
        );
        require(bytes(_descricao).length > 0, "RifaDAO: descricao nao pode ser vazia");
        require(_duracaoDias >= 1, "RifaDAO: duracao minima de 1 dia");

        uint256 id = totalPropostas;
        totalPropostas++;

        propostas[id] = Proposta({
            id: id,
            descricao: _descricao,
            votosFavor: 0,
            votosContra: 0,
            prazoEncerramento: block.timestamp + (_duracaoDias * 1 days),
            executada: false,
            status: StatusProposta.Ativa
        });

        emit PropostaCriada(id, _descricao, msg.sender, propostas[id].prazoEncerramento);
    }

    /**
     * @notice Registra o voto do chamador em uma proposta ativa
     * @param _propostaId ID da proposta
     * @param _favor      true = a favor, false = contra
     */
    function votar(uint256 _propostaId, bool _favor) external {
        require(_propostaId < totalPropostas, "RifaDAO: proposta inexistente");

        Proposta storage proposta = propostas[_propostaId];

        require(proposta.status == StatusProposta.Ativa, "RifaDAO: proposta nao esta ativa");
        require(block.timestamp <= proposta.prazoEncerramento, "RifaDAO: prazo de votacao encerrado");
        require(!jaVotou[_propostaId][msg.sender], "RifaDAO: voce ja votou nesta proposta");

        uint256 peso = token.balanceOf(msg.sender);
        require(peso > 0, "RifaDAO: sem tokens para votar");

        jaVotou[_propostaId][msg.sender] = true;

        if (_favor) {
            proposta.votosFavor += peso;
        } else {
            proposta.votosContra += peso;
        }

        emit VotoRegistrado(_propostaId, msg.sender, _favor, peso);
    }

    /**
     * @notice Finaliza uma proposta após o prazo de votação
     * @dev Verifica quórum (10% do supply total deve ter votado) e maioria simples
     * @param _propostaId ID da proposta a finalizar
     */
    function finalizarProposta(uint256 _propostaId) external {
        require(_propostaId < totalPropostas, "RifaDAO: proposta inexistente");

        Proposta storage proposta = propostas[_propostaId];

        require(proposta.status == StatusProposta.Ativa, "RifaDAO: proposta ja finalizada");
        require(
            block.timestamp > proposta.prazoEncerramento,
            "RifaDAO: votacao ainda em andamento"
        );

        uint256 totalVotos = proposta.votosFavor + proposta.votosContra;
        uint256 totalSupply = token.totalSupply();
        uint256 quorumNecessario = (totalSupply * QUORUM_PERCENTUAL) / 100;

        proposta.executada = true;

        if (totalVotos >= quorumNecessario && proposta.votosFavor > proposta.votosContra) {
            proposta.status = StatusProposta.Aprovada;
        } else {
            proposta.status = StatusProposta.Rejeitada;
        }

        emit PropostaFinalizada(
            _propostaId,
            proposta.status,
            proposta.votosFavor,
            proposta.votosContra
        );
    }

    // ─── Funções de leitura ────────────────────────────────────────────────────

    /**
     * @notice Retorna os dados completos de uma proposta
     */
    function getProposta(uint256 _id) external view returns (Proposta memory) {
        require(_id < totalPropostas, "RifaDAO: proposta inexistente");
        return propostas[_id];
    }

    /**
     * @notice Retorna todas as propostas cadastradas
     */
    function getTodasPropostas() external view returns (Proposta[] memory) {
        Proposta[] memory lista = new Proposta[](totalPropostas);
        for (uint256 i = 0; i < totalPropostas; i++) {
            lista[i] = propostas[i];
        }
        return lista;
    }

    /**
     * @notice Verifica se um endereço já votou em uma proposta
     */
    function verificarVoto(uint256 _propostaId, address _votante) external view returns (bool) {
        return jaVotou[_propostaId][_votante];
    }
}
