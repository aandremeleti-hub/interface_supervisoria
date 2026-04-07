import './StatusIndicator.css'

export const StatusIndicator = ({ activeStatus }) => {
    return (
        <div className="status-indicator">
            <div className="status-indicator-container">
                <div className="status-indicator-item">
                    <div className={`status-indicator-light ${activeStatus === 'moving' ? 'status-indicator-light--active-moving' : 'status-indicator-light--inactive'}`} />
                    <p className="status-indicator-label">Em Movimento</p>
                </div>

                <div className="status-indicator-item">
                    <div className={`status-indicator-light ${activeStatus === 'home' ? 'status-indicator-light--active-home' : 'status-indicator-light--inactive'}`} />
                    <p className="status-indicator-label">Home</p>
                </div>

                <div className="status-indicator-item">
                    <div className={`status-indicator-light ${activeStatus === 'sleep' ? 'status-indicator-light--active-sleep' : 'status-indicator-light--inactive'}`} />
                    <p className="status-indicator-label">Sleep</p>
                </div>
            </div>
        </div>
    )
}
