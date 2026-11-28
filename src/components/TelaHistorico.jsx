function TelaHistorico({ registros, onExcluir, onLimparTudo }) {
  const totalGanho = registros.reduce((acc, item) => acc + item.ganhoBruto, 0)
  const totalGastos = registros.reduce((acc, item) => acc + item.totalGastos, 0)
  const lucroAcumulado = registros.reduce((acc, item) => acc + item.lucroLiquido, 0)

  return (
    <section className="card-painel">
      <h2>Histórico de Dias</h2>
      <p className="app-subtitulo">Acompanhe os fechamentos salvos neste navegador.</p>

      <div className="totais-grid">
        <div className="total-box">
          <small>Ganhos</small>
          <strong>R$ {totalGanho.toFixed(2)}</strong>
        </div>
        <div className="total-box">
          <small>Gastos</small>
          <strong>R$ {totalGastos.toFixed(2)}</strong>
        </div>
        <div className="total-box">
          <small>Lucro Total</small>
          <strong className={lucroAcumulado >= 0 ? 'positivo' : 'negativo'}>
            R$ {lucroAcumulado.toFixed(2)}
          </strong>
        </div>
      </div>

      {registros.length === 0 ? (
        <p className="app-subtitulo">
          Nenhum dia salvo ainda. Vá em <strong>Hoje</strong> e clique em{' '}
          <strong>Salvar Dia no Histórico</strong>.
        </p>
      ) : (
        <>
          <button
            type="button"
            onClick={onLimparTudo}
            className="btn-perigo"
          >
            Apagar Todo o Histórico
          </button>

          <div className="historico-lista">
            {registros.map((dia) => (
              <div key={dia.id} className="historico-item">
                <div className="historico-detalhes">
                  <strong>{dia.data}</strong>
                  <span className="historico-meta">
                    Ganho: R$ {dia.ganhoBruto.toFixed(2)} · Gastos: R$ {dia.totalGastos.toFixed(2)} · KM: {dia.kmRodados}
                  </span>
                  <strong className={dia.lucroLiquido >= 0 ? 'positivo' : 'negativo'}>
                    Lucro: R$ {dia.lucroLiquido.toFixed(2)} (R$ {dia.lucroPorKm.toFixed(2)}/km)
                  </strong>
                </div>

                <button
                  type="button"
                  onClick={() => onExcluir(dia.id)}
                  className="btn-perigo"
                >
                  Excluir
                </button>
              </div>
            ))}
          </div>
        </>
      )}
    </section>
  )
}

export default TelaHistorico