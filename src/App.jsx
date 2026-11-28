import { useEffect, useState } from 'react'
import './App.css'
import TelaHistorico from './components/TelaHistorico'

const CHAVE_STORAGE = 'controle_lucro_historico'

function App() {
  const [abaAtiva, setAbaAtiva] = useState('hoje')

  const [ganhoBruto, setGanhoBruto] = useState('')
  const [combustivel, setCombustivel] = useState('')
  const [outrosGastos, setOutrosGastos] = useState('')
  const [kmRodados, setKmRodados] = useState('')
  const [mensagemSalvo, setMensagemSalvo] = useState('')

  const [registros, setRegistros] = useState(() => {
    const salvo = localStorage.getItem(CHAVE_STORAGE)
    if (!salvo) return []
    try {
      return JSON.parse(salvo)
    } catch {
      return []
    }
  })

  useEffect(() => {
    localStorage.setItem(CHAVE_STORAGE, JSON.stringify(registros))
  }, [registros])

  const valorGanho = Number(ganhoBruto) || 0
  const valorCombustivel = Number(combustivel) || 0
  const valorOutros = Number(outrosGastos) || 0
  const valorKm = Number(kmRodados) || 0

  const totalGastos = valorCombustivel + valorOutros
  const lucroLiquido = valorGanho - totalGastos
  const lucroPorKm = valorKm > 0 ? lucroLiquido / valorKm : 0

  function limparCampos() {
    setGanhoBruto('')
    setCombustivel('')
    setOutrosGastos('')
    setKmRodados('')
  }

  function salvarDiaNoHistorico() {
    if (valorGanho === 0 && totalGastos === 0 && valorKm === 0) {
      setMensagemSalvo('Preencha algum valor antes de salvar.')
      return
    }

    const novoRegistro = {
      id: Date.now(),
      data: new Date().toLocaleDateString('pt-BR'),
      ganhoBruto: valorGanho,
      combustivel: valorCombustivel,
      outrosGastos: valorOutros,
      totalGastos,
      kmRodados: valorKm,
      lucroLiquido,
      lucroPorKm
    }

    setRegistros((atual) => [novoRegistro, ...atual])
    limparCampos()
    setMensagemSalvo('Dia salvo no histórico!')
    setTimeout(() => setMensagemSalvo(''), 2500)
  }

  function excluirRegistro(id) {
    setRegistros((atual) => atual.filter((item) => item.id !== id))
  }

  function limparHistorico() {
    setRegistros([])
  }

  return (
    <main className="app-container">
      <header className="app-header">
        <h1>🏍️ Controle de Lucro</h1>
        <p className="app-subtitulo">Fechamento diário de ganhos, gastos e lucro por km.</p>
      </header>

      <nav className="abas-nav" aria-label="Navegação principal">
        <button
          type="button"
          onClick={() => setAbaAtiva('hoje')}
          className={`aba-btn ${abaAtiva === 'hoje' ? 'ativa' : ''}`}
        >
          Hoje
        </button>
        <button
          type="button"
          onClick={() => setAbaAtiva('historico')}
          className={`aba-btn ${abaAtiva === 'historico' ? 'ativa' : ''}`}
        >
          Histórico ({registros.length})
        </button>
      </nav>

      {abaAtiva === 'hoje' ? (
        <>
          <section className="card-painel">
            <h2>Lançamento do Dia</h2>

            <div className="form-grid">
              <label className="campo-grupo">
                Ganhos do dia (R$)
                <input
                  type="number"
                  step="0.01"
                  placeholder="Ex: 180.00"
                  value={ganhoBruto}
                  onChange={(e) => setGanhoBruto(e.target.value)}
                  className="campo-input"
                />
              </label>

              <label className="campo-grupo">
                Gasto com combustível (R$)
                <input
                  type="number"
                  step="0.01"
                  placeholder="Ex: 35.00"
                  value={combustivel}
                  onChange={(e) => setCombustivel(e.target.value)}
                  className="campo-input"
                />
              </label>

              <label className="campo-grupo">
                Outros gastos — alimentação, óleo, etc. (R$)
                <input
                  type="number"
                  step="0.01"
                  placeholder="Ex: 15.00"
                  value={outrosGastos}
                  onChange={(e) => setOutrosGastos(e.target.value)}
                  className="campo-input"
                />
              </label>

              <label className="campo-grupo">
                KM rodados no dia
                <input
                  type="number"
                  step="0.1"
                  placeholder="Ex: 120"
                  value={kmRodados}
                  onChange={(e) => setKmRodados(e.target.value)}
                  className="campo-input"
                />
              </label>

              <div className="acoes-linha">
                <button
                  type="button"
                  onClick={salvarDiaNoHistorico}
                  className="btn-primario"
                >
                  Salvar Dia no Histórico
                </button>
                <button
                  type="button"
                  onClick={limparCampos}
                  className="btn-secundario"
                >
                  Limpar
                </button>
              </div>

              {mensagemSalvo && <p className="mensagem-feedback">{mensagemSalvo}</p>}
            </div>
          </section>

          <section className="card-painel">
            <h2>Resumo do Dia</h2>

            <div className="resumo-linha">
              <span>Total de Gastos</span>
              <strong>R$ {totalGastos.toFixed(2)}</strong>
            </div>

            <div className="resumo-linha">
              <span>Lucro Líquido</span>
              <strong className={`resumo-destaque ${lucroLiquido >= 0 ? 'positivo' : 'negativo'}`}>
                R$ {lucroLiquido.toFixed(2)}
              </strong>
            </div>

            <div className="resumo-linha">
              <span>Lucro por KM</span>
              <strong>R$ {lucroPorKm.toFixed(2)} / km</strong>
            </div>
          </section>
        </>
      ) : (
        <TelaHistorico
          registros={registros}
          onExcluir={excluirRegistro}
          onLimparTudo={limparHistorico}
        />
      )}
    </main>
  )
}

export default App