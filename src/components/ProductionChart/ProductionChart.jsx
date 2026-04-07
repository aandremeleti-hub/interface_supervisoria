import './ProductionChart.css'

export const ProductionChart = ({ data, targetRate, currentRate }) => {
    return (
        <div className="production-chart">
            <div className="production-chart-header">
                <h3 className="production-chart-title">Taxa de Produção</h3>
                <div className="production-chart-rate">
                    <p className="production-chart-rate-value">{currentRate}</p>
                    <p className="production-chart-rate-unit">ciclos/h</p>
                </div>
            </div>

            <div className="production-chart-graph">
                <div className="production-chart-y-axis">
                    <span className="production-chart-y-label">ciclos/h</span>
                    <div className="production-chart-y-ticks">
                        <span>25</span>
                        <span>14</span>
                        <span>7</span>
                        <span>0</span>
                    </div>
                </div>

                <div className="production-chart-grid">
                    <div className="production-chart-grid-lines">
                        <div className="production-chart-grid-line" />
                        <div className="production-chart-grid-line" />
                        <div className="production-chart-grid-line" />
                        <div className="production-chart-grid-line" />
                    </div>

                    <div className="production-chart-target-line" style={{ bottom: `${(targetRate / 25) * 100}%` }} />

                    <div className="production-chart-data-points">
                        {data.map((point, index) => (
                            <div
                                key={index}
                                className="production-chart-point"
                                style={{
                                    left: `${(index / (data.length - 1)) * 100}%`,
                                    bottom: `${(point.rate / 25) * 100}%`
                                }}
                            />
                        ))}
                    </div>

                    <svg className="production-chart-line-svg" viewBox="0 0 100 100" preserveAspectRatio="none">
                        <polyline
                            points={data.map((point, index) =>
                                `${(index / (data.length - 1)) * 100},${100 - (point.rate / 25) * 100}`
                            ).join(' ')}
                            fill="none"
                            stroke="var(--primary-19)"
                            strokeWidth="0.5"
                        />
                    </svg>
                </div>

                <div className="production-chart-x-axis">
                    {data.map((point, index) => (
                        <span key={index} className="production-chart-x-label">
                            {point.time}
                        </span>
                    ))}
                </div>
            </div>

            <div className="production-chart-footer">
                <p className="production-chart-footer-text">Última atualização:</p>
                <p className="production-chart-footer-time">14:32</p>
            </div>
        </div>
    )
}
