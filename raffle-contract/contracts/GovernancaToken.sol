// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

/**
 * @title GovernancaToken
 * @notice Token ERC-20 de governança da RifaDAO.
 *         Cada token representa 1 voto nas propostas da DAO.
 * @dev Herda ERC20 e Ownable da OpenZeppelin v5.
 */
contract GovernancaToken is ERC20, Ownable {

    /// @notice Supply máximo de tokens (1.000.000 GTK)
    uint256 public constant SUPPLY_MAXIMO = 1_000_000 * 10 ** 18;

    /**
     * @param _dono Endereço que receberá o supply inicial e será o dono do contrato
     */
    constructor(address _dono) ERC20("GovernancaToken", "GTK") Ownable(_dono) {
        // Cunha metade do supply para o dono no deploy; o restante pode ser distribuído via cunhar()
        _mint(_dono, SUPPLY_MAXIMO / 2);
    }

    /**
     * @notice Permite ao dono cunhar tokens adicionais para novos membros
     * @param _destinatario Endereço que receberá os tokens
     * @param _quantidade Quantidade de tokens a cunhar (em wei, já com 18 casas decimais)
     */
    function cunhar(address _destinatario, uint256 _quantidade) external onlyOwner {
        require(
            totalSupply() + _quantidade <= SUPPLY_MAXIMO,
            "GovernancaToken: supply maximo atingido"
        );
        _mint(_destinatario, _quantidade);
    }
}
