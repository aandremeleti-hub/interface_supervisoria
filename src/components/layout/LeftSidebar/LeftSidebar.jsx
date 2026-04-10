    import './LeftSidebar.css'
    import { FeedEventItem } from '../../FeedEventItem/FeedEventItem'
    import { AlertCard } from '../../AlertCard/AlertCard'

    export const LeftSidebar = ({lista}) => {
        const feedEvents = [
            { time: '14:32', feature: '—', text: 'Rampa 2 iniciada', iconColor: '#00C950' },
            { time: '14:28', feature: '—', text: 'Ciclo concluído', iconColor: '#00C950' },
            { time: '14:25', feature: '—', text: 'Rampa 1 pausada', iconColor: '#00C950' },
            { time: '14:20', feature: '—', text: 'Alerta de temperatura', iconColor: '#00C950' },
            { time: '14:15', feature: '—', text: 'Sistema reiniciado', iconColor: '#00C950' },
            { time: '14:10', feature: '—', text: 'Rampa 2 iniciada', iconColor: '#00C950' }
        ]

        const alerts = [
            {
                message: 'Robô parado há 12min — verificar linha',
                time: '14:20',
                alertType: 'critical'
            },
            {
                message: 'Temperatura acima do normal — verificar resfriamento',
                time: '14:15',
                alertType: 'warning'
            },
            {
                message: 'Manutenção preventiva agendada para amanhã',
                time: '14:10',
                alertType: 'info'
            }
        ]

        return (
            <aside className="left-sidebar">
                <div className="left-sidebar-feed">
                    <h2 className="left-sidebar-title">Feed de Eventos</h2>
                    <div className="left-sidebar-feed-content">
                        {lista.map((event, index) => (
                            <FeedEventItem
                                key={index}
                                time={event.time}
                                feature={event.feature}
                                text={event.text}
                                iconColor={event.iconColor}
                            />
                        ))}
                    </div>
                </div>

                <div className="left-sidebar-alerts">
                    <div className="left-sidebar-alerts-header">
                        <h2 className="left-sidebar-title">Alertas</h2>
                        <div className="left-sidebar-alerts-info">
                            <span className="left-sidebar-alerts-info-text">3 não tratados</span>
                        </div>
                    </div>
                    <div className="left-sidebar-alerts-content">
                        {alerts.map((alert, index) => (
                            <AlertCard
                                key={index}
                                message={alert.message}
                                time={alert.time}
                                alertType={alert.alertType}
                            />
                        ))}
                    </div>
                </div>

                <div className="left-sidebar-progress">
                    <div className="left-sidebar-progress-header">
                        <h2 className="left-sidebar-title">Progresso do Turno</h2>
                        <span className="left-sidebar-progress-percentage">67%</span>
                    </div>
                    <div className="left-sidebar-progress-time">
                        <span className="left-sidebar-progress-time-start">06:00</span>
                        <span className="left-sidebar-progress-time-end">14:00</span>
                    </div>
                    <div className="left-sidebar-progress-bar">
                        <div className="left-sidebar-progress-bar-fill" style={{ width: '67%' }} />
                    </div>
                    <p className="left-sidebar-progress-text">5h 20min restantes</p>
                </div>
            </aside>
        )
    }
