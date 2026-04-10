import './ProductionChart.css'

export const ProductionChart = ({ currentRate, rampStatus }) => {
    return (
        <div className="production-chart">
            <div className="production-chart-header">
                <h3 className="production-chart-title">Rampa em execução</h3>
                <div className="production-chart-rate">
                    <p className="production-chart-rate-value">{currentRate}</p>
                    <p className="production-chart-rate-unit">ciclos/h</p>
                </div>
            </div>

            <div className="production-chart-graph">


                <div className="production-chart-grid">
                    <div className="status-indicator">
                        <div className="status-indicator-container">
                            <div className="status-indicator-item">
                                <div className={`status-indicator-light ${rampStatus.includes('Rampa 1 em execução') ? 'status-indicator-light--active-moving' : 'status-indicator-light--inactive'}`} />
                                <p className="status-indicator-label">Preto</p>
                            </div>

                            <div className="status-indicator-item">
                                <div className={`status-indicator-light ${rampStatus.includes('Rampa 2 em execução') ? 'status-indicator-light--active-home' : 'status-indicator-light--inactive'}`} />
                                <p className="status-indicator-label">Vermelho</p>
                            </div>

                            <div className="status-indicator-item">
                                <div className={`status-indicator-light ${rampStatus.includes('Rampa 3 em execução') ? 'status-indicator-light--active-sleep' : 'status-indicator-light--inactive'}`} />
                                <p className="status-indicator-label">Cinza</p>
                            </div>
                        </div>
                    </div>
                </div>


            </div>

            <div className="production-chart-footer">
                <p className="production-chart-footer-text">Última atualização:</p>
                <p className="production-chart-footer-time">14:32</p>
            </div>
        </div>
    )
}
