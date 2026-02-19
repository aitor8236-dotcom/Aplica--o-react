import styled from 'styled-components'

// ========================================
// STYLED COMPONENTS - CSS-in-JS
// ========================================

// Container principal do card
const CardContainer = styled.div`
  background: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  display: flex;
  flex-direction: column;
  height: 100%;

  &:hover {
    transform: translateY(-5px);
    box-shadow: 0 4px 16px rgba(0, 0, 0, 0.15);
  }
`

// Container da imagem
const ImagemContainer = styled.div`
  width: 100%;
  height: 200px;
  overflow: hidden;
  background: #f0f0f0;
`

// Imagem do produto
const ImagemProduto = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s ease;

  ${CardContainer}:hover & {
    transform: scale(1.05);
  }
`

// Container das informações
const InfoContainer = styled.div`
  padding: 20px;
  display: flex;
  flex-direction: column;
  flex-grow: 1;
`

// Nome do produto
const NomeProduto = styled.h3`
  font-size: 1.25rem;
  font-weight: 600;
  color: #333;
  margin-bottom: 10px;
  line-height: 1.4;
`

// Descrição do produto
const DescricaoProduto = styled.p`
  font-size: 0.9rem;
  color: #666;
  margin-bottom: 15px;
  flex-grow: 1;
  line-height: 1.5;
`

// Footer do card (preço e botão)
const CardFooter = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: auto;
  gap: 15px;

  @media (max-width: 768px) {
    flex-direction: column;
    align-items: stretch;
    gap: 10px;
  }
`

// Preço do produto
const PrecoProduto = styled.span`
  font-size: 1.5rem;
  font-weight: bold;
  color: #667eea;
  white-space: nowrap;

  @media (max-width: 768px) {
    text-align: center;
  }
`

// Botão com estilização dinâmica baseada na prop 'adicionado'
const BotaoAdicionar = styled.button`
  background: ${props => props.adicionado ? '#198754' : '#6c757d'};
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 6px;
  font-size: 0.9rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  white-space: nowrap;

  &:hover {
    opacity: 0.9;
    transform: ${props => props.adicionado ? 'none' : 'translateY(-2px)'};
    box-shadow: ${props => props.adicionado ? 'none' : '0 4px 8px rgba(0, 0, 0, 0.2)'};
  }

  &:active {
    transform: translateY(0);
  }

  &:disabled {
    cursor: not-allowed;
    opacity: 0.6;
  }

  /* Efeito de pulsação quando adicionado */
  ${props => props.adicionado && `
    animation: pulse 0.5s ease;
  `}

  @keyframes pulse {
    0% {
      transform: scale(1);
    }
    50% {
      transform: scale(1.05);
    }
    100% {
      transform: scale(1);
    }
  }
`

// Badge de status (opcional)
const BadgeStatus = styled.span`
  position: absolute;
  top: 10px;
  right: 10px;
  background: ${props => props.adicionado ? '#198754' : 'transparent'};
  color: white;
  padding: 5px 12px;
  border-radius: 20px;
  font-size: 0.75rem;
  font-weight: 600;
  opacity: ${props => props.adicionado ? '1' : '0'};
  transition: opacity 0.3s ease;
  pointer-events: none;
`

// Wrapper para posicionamento relativo
const CardWrapper = styled.div`
  position: relative;
`

// ========================================
// COMPONENTE PRINCIPAL
// ========================================

function CardProduto({ nome, preco, imagem, descricao, adicionado, onToggleAdicionar, id }) {
  const handleClick = () => {
    if (onToggleAdicionar) {
      onToggleAdicionar(id)
    }
  }

  return (
    <CardWrapper>
      <BadgeStatus adicionado={adicionado}>✓ Adicionado</BadgeStatus>
      <CardContainer>
        <ImagemContainer>
          <ImagemProduto src={imagem} alt={nome} />
        </ImagemContainer>
        <InfoContainer>
          <NomeProduto>{nome}</NomeProduto>
          <DescricaoProduto>{descricao}</DescricaoProduto>
          <CardFooter>
            <PrecoProduto>
              R$ {parseFloat(preco).toFixed(2)}
            </PrecoProduto>
            <BotaoAdicionar 
              adicionado={adicionado}
              onClick={handleClick}
            >
              {adicionado ? '✓ No Carrinho' : '+ Adicionar'}
            </BotaoAdicionar>
          </CardFooter>
        </InfoContainer>
      </CardContainer>
    </CardWrapper>
  )
}

export default CardProduto
