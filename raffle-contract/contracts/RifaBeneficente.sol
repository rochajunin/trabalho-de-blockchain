// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/access/Ownable.sol";

contract RifaBeneficente is Ownable {

    uint256 public constant MAX_BILHETES = 100;
    uint256 public precoBilhete;
    bool public rifaAtiva;
    uint256 public bilhetesVendidos;

    // numero (1..100) => endereço do comprador (address(0) = disponível)
    mapping(uint256 => address) public bilhetes;

    event BilheteComprado(address indexed comprador, uint256 numero);
    event RifaSorteada(address indexed vencedor, uint256 premioTotal);
    event StatusRifaAlterado(bool status);

    constructor(uint256 _precoBilhete) Ownable(msg.sender) {
        require(_precoBilhete > 0, "RifaBeneficente: preco deve ser maior que zero");
        precoBilhete = _precoBilhete;
        rifaAtiva = true;
    }

    function comprarBilhete(uint256 numero) external payable {
        require(rifaAtiva, "RifaBeneficente: a rifa nao esta ativa no momento");
        require(
            msg.value == precoBilhete,
            "RifaBeneficente: valor enviado diferente do preco do bilhete"
        );
        require(
            numero >= 1 && numero <= MAX_BILHETES,
            "RifaBeneficente: numero invalido"
        );
        require(
            bilhetes[numero] == address(0),
            "RifaBeneficente: numero ja comprado"
        );

        bilhetes[numero] = msg.sender;
        bilhetesVendidos++;

        emit BilheteComprado(msg.sender, numero);
    }

    function sortearGanhador() external onlyOwner {
        require(
            bilhetesVendidos > 0,
            "RifaBeneficente: nenhum participante inscrito para sortear"
        );

        // Coletar todos os números comprados
        uint256[] memory numerosComprados = new uint256[](bilhetesVendidos);
        uint256 idx = 0;
        for (uint256 i = 1; i <= MAX_BILHETES; i++) {
            if (bilhetes[i] != address(0)) {
                numerosComprados[idx] = i;
                idx++;
            }
        }

        uint256 indiceVencedor = uint256(
            keccak256(
                abi.encodePacked(
                    block.timestamp,
                    block.prevrandao,
                    bilhetesVendidos,
                    numerosComprados[0]
                )
            )
        ) % bilhetesVendidos;

        address vencedor = bilhetes[numerosComprados[indiceVencedor]];
        uint256 premioTotal = address(this).balance;

        // Resetar todos os bilhetes
        for (uint256 i = 1; i <= MAX_BILHETES; i++) {
            bilhetes[i] = address(0);
        }
        bilhetesVendidos = 0;

        (bool sucesso, ) = payable(vencedor).call{value: premioTotal}("");
        require(sucesso, "RifaBeneficente: falha ao transferir o premio ao vencedor");

        emit RifaSorteada(vencedor, premioTotal);
    }

    function setRifaAtiva(bool _status) external onlyOwner {
        rifaAtiva = _status;
        emit StatusRifaAlterado(_status);
    }

    function setPrecoBilhete(uint256 _novoPreco) external onlyOwner {
        require(!rifaAtiva, "RifaBeneficente: feche a rifa antes de alterar o preco");
        require(_novoPreco > 0, "RifaBeneficente: preco deve ser maior que zero");
        precoBilhete = _novoPreco;
    }

    // Retorna array de 100 endereços (índice 0 = número 1, ..., índice 99 = número 100)
    // address(0) = disponível; qualquer outro = comprado por esse endereço
    function getTodosOsBilhetes() external view returns (address[] memory) {
        address[] memory todos = new address[](MAX_BILHETES);
        for (uint256 i = 0; i < MAX_BILHETES; i++) {
            todos[i] = bilhetes[i + 1];
        }
        return todos;
    }

    function getTotalBilhetes() external view returns (uint256) {
        return bilhetesVendidos;
    }

    function getPremioAtual() external view returns (uint256) {
        return address(this).balance;
    }
}
