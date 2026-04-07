import './AlertCard.css'

export const AlertCard = ({ message, time, alertType }) => {
    return (
        <div className={`alert-card alert-card--${alertType}`}>
            <div className="alert-card-container">
                <div className="alert-card-icon" />
                <div className="alert-card-content">
                    <p className="alert-card-message">{message}</p>
                    <p className="alert-card-time">{time}</p>
                </div>
            </div>
        </div>
    )
}
