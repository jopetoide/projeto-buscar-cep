// src/components/BuscaCep.jsx
import { useState, forwardRef, useImperativeHandle } from 'react'
import { Form, Spinner, Alert } from 'react-bootstrap'

// Componente que recebe o CEP digitado e busca o endereço na API ViaCEP
// Usa forwardRef + useImperativeHandle para que a tela pai (Busca.jsx)
// possa chamar a função buscarEndereco() de fora do componente
const BuscaCep = forwardRef(function BuscaCep({ onEnderecoEncontrado }, ref) {
  const [cep, setCep] = useState('')
  const [carregando, setCarregando] = useState(false)
  const [erro, setErro] = useState('')

  // Função que busca o endereço na API ViaCEP a partir do CEP digitado
  async function buscarEndereco() {
    setErro('')

    // Remove caracteres não numéricos do CEP
    const cepLimpo = cep.replace(/\D/g, '')

    if (cepLimpo.length !== 8) {
      setErro('Digite um CEP válido com 8 números.')
      return
    }

    setCarregando(true)

    try {
      const resposta = await fetch(`https://viacep.com.br/ws/${cepLimpo}/json/`)
      const dados = await resposta.json()

      if (dados.erro) {
        setErro('CEP não encontrado.')
        return
      }

      // Envia o endereço encontrado para o componente pai (Busca.jsx)
      onEnderecoEncontrado(dados)
    } catch (error) {
      setErro('Erro ao buscar o CEP. Tente novamente.')
    } finally {
      setCarregando(false)
    }
  }

  // Expõe a função buscarEndereco para ser chamada pelo componente pai via ref
  useImperativeHandle(ref, () => ({
    buscarEndereco
  }))

  return (
    <Form className="mb-3">
      <Form.Group>
        <Form.Label>Digite o CEP</Form.Label>
        <Form.Control
          type="text"
          placeholder="Ex: 01001000"
          value={cep}
          onChange={(e) => setCep(e.target.value)}
          maxLength={9}
        />
      </Form.Group>

      {carregando && (
        <div className="mt-2">
          <Spinner animation="border" size="sm" /> Buscando...
        </div>
      )}

      {erro && (
        <Alert variant="danger" className="mt-2">
          {erro}
        </Alert>
      )}
    </Form>
  )
})

export default BuscaCep
