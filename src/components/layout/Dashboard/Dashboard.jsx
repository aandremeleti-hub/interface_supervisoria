import './Dashboard.css'
import { LeftSidebar } from '../LeftSidebar/LeftSidebar'
import { CenterArea } from '../CenterArea/CenterArea'
import { RightSidebar } from '../RightSidebar/RightSidebar'
import { useEffect, useState } from 'react'

export const Dashboard = () => {

    const [eventsNodeRed, setEventsNodeRed] = useState([])
    const [rampStatus, setRampStatus] = useState('')

    const cores = {
        EXECUTANDO: '#00C950',
        HOME: '#51A2FF',
        INATIVO: '#ffee00',
        ERRO: '#ff0000'
    }

    useEffect(() => {
        const eventSource = new EventSource('http://localhost:3001/events')

        eventSource.onmessage = (event) => {
            const data = JSON.parse(event.data)
            const hora = new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
            const novoEvento = { time: hora, text: data.status_robo, iconColor: data.status_robo.includes("em execução") ? '#00C950' : '#888' }
            setEventsNodeRed(prev => [novoEvento, ...prev].slice(0, 3))
            setRampStatus(data.status_robo)
        }

        return () => {
            eventSource.close()
        }
    }, [])


    return (
        <div className="dashboard">
            <div className="dashboard-topbar">
                <div className="dashboard-topbar-connection">
                    <div className="dashboard-topbar-connection-icon" />
                    <div className="dashboard-topbar-connection-content">
                        <p className="dashboard-topbar-connection-status">Conectado</p>
                        <p className="dashboard-topbar-connection-time">Última leitura: 14:32</p>
                    </div>
                </div>

                <div className="dashboard-topbar-center">
                    <h1 className="dashboard-topbar-title">FANUC — Monitoramento de Produção</h1>
                </div>

                <div className="dashboard-topbar-time">
                    <div className="dashboard-topbar-time-content">
                        <p className="dashboard-topbar-time-clock">14:32:45</p>
                        <p className="dashboard-topbar-time-status">Em operação</p>
                    </div>
                </div>
            </div>

            <div className="dashboard-main">
                <LeftSidebar lista={eventsNodeRed} />
                <CenterArea rampStatus={rampStatus}/>
                <RightSidebar />
            </div>
        </div>
    )
}
