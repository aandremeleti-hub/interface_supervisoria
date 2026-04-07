import { useState } from 'react'
import './RightSidebar.css'
import { RampButton } from '../../RampButton/RampButton'

export const RightSidebar = () => {
    const [activeRamp, setActiveRamp] = useState('ramp1')

    const handleRampClick = (ramp) => {
        setActiveRamp(ramp)
    }

    return (
        <aside className="right-sidebar">
            <div className="right-sidebar-proportion">
                <h2 className="right-sidebar-title">Proporção de Estados</h2>

                <div className="right-sidebar-donut">
                    <svg viewBox="0 0 140 140" className="right-sidebar-donut-svg">
                        <circle
                            cx="70"
                            cy="70"
                            r="60"
                            fill="none"
                            stroke="var(--primary-10)"
                            strokeWidth="20"
                            strokeDasharray="226 377"
                            strokeDashoffset="0"
                        />
                        <circle
                            cx="70"
                            cy="70"
                            r="60"
                            fill="none"
                            stroke="var(--primary-19)"
                            strokeWidth="20"
                            strokeDasharray="94 377"
                            strokeDashoffset="-226"
                        />
                        <circle
                            cx="70"
                            cy="70"
                            r="60"
                            fill="none"
                            stroke="var(--primary-21)"
                            strokeWidth="20"
                            strokeDasharray="57 377"
                            strokeDashoffset="-320"
                        />
                    </svg>
                    <div className="right-sidebar-donut-center">
                        <p className="right-sidebar-donut-value">18</p>
                        <p className="right-sidebar-donut-label">ciclos</p>
                    </div>
                </div>

                <div className="right-sidebar-legend">
                    <div className="right-sidebar-legend-item">
                        <div className="right-sidebar-legend-icon" style={{ backgroundColor: 'var(--primary-10)' }} />
                        <span className="right-sidebar-legend-text">Movimento</span>
                        <span className="right-sidebar-legend-value">60%</span>
                    </div>
                    <div className="right-sidebar-legend-item">
                        <div className="right-sidebar-legend-icon" style={{ backgroundColor: 'var(--primary-19)' }} />
                        <span className="right-sidebar-legend-text">Home</span>
                        <span className="right-sidebar-legend-value">25%</span>
                    </div>
                    <div className="right-sidebar-legend-item">
                        <div className="right-sidebar-legend-icon" style={{ backgroundColor: 'var(--primary-21)' }} />
                        <span className="right-sidebar-legend-text">Sleep</span>
                        <span className="right-sidebar-legend-value">15%</span>
                    </div>
                    <div className="right-sidebar-availability">
                        <span className="right-sidebar-availability-text">Disponibilidade</span>
                        <span className="right-sidebar-availability-value">96.8%</span>
                    </div>
                </div>
            </div>

            <div className="right-sidebar-active-program">
                <h2 className="right-sidebar-title">Programa Ativo</h2>
                <div className="right-sidebar-buttons">
                    <div className="right-sidebar-buttons-row">
                        <RampButton
                            label="Rampa 1"
                            isActive={activeRamp === 'ramp1'}
                            onClick={() => handleRampClick('ramp1')}
                        />
                        <RampButton
                            label="Rampa 2"
                            isActive={activeRamp === 'ramp2'}
                            onClick={() => handleRampClick('ramp2')}
                        />
                    </div>
                    <div className="right-sidebar-buttons-row">
                        <RampButton
                            label="Rampa 3"
                            isActive={activeRamp === 'ramp3'}
                            onClick={() => handleRampClick('ramp3')}
                        />
                        <RampButton
                            label="Nenhum"
                            isActive={activeRamp === 'none'}
                            onClick={() => handleRampClick('none')}
                        />
                    </div>
                </div>
            </div>

            <div className="right-sidebar-cycles">
                <h2 className="right-sidebar-title">Ciclos por Programa</h2>
                <div className="right-sidebar-cycles-list">
                    <div className="right-sidebar-cycle-item">
                        <div className="right-sidebar-cycle-header">
                            <span className="right-sidebar-cycle-name">Rampa 1</span>
                            <span className="right-sidebar-cycle-value">142</span>
                        </div>
                        <div className="right-sidebar-cycle-bar">
                            <div className="right-sidebar-cycle-bar-fill" style={{ width: '100%', backgroundColor: 'var(--primary-10)' }} />
                        </div>
                    </div>

                    <div className="right-sidebar-cycle-item">
                        <div className="right-sidebar-cycle-header">
                            <span className="right-sidebar-cycle-name">Rampa 2</span>
                            <span className="right-sidebar-cycle-value">87</span>
                        </div>
                        <div className="right-sidebar-cycle-bar">
                            <div className="right-sidebar-cycle-bar-fill" style={{ width: '61%', backgroundColor: 'var(--primary-19)' }} />
                        </div>
                    </div>

                    <div className="right-sidebar-cycle-item">
                        <div className="right-sidebar-cycle-header">
                            <span className="right-sidebar-cycle-name">Rampa 3</span>
                            <span className="right-sidebar-cycle-value">34</span>
                        </div>
                        <div className="right-sidebar-cycle-bar">
                            <div className="right-sidebar-cycle-bar-fill" style={{ width: '24%', backgroundColor: 'var(--primary-21)' }} />
                        </div>
                    </div>
                </div>
            </div>
        </aside>
    )
}
