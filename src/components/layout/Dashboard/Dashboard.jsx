import './Dashboard.css'
import { LeftSidebar } from '../LeftSidebar/LeftSidebar'
import { CenterArea } from '../CenterArea/CenterArea'
import { RightSidebar } from '../RightSidebar/RightSidebar'

export const Dashboard = () => {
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
                <LeftSidebar />
                <CenterArea />
                <RightSidebar />
            </div>
        </div>
    )
}
