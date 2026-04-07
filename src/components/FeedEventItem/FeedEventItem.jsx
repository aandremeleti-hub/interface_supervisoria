import './FeedEventItem.css'

export const FeedEventItem = ({ time, feature, text, iconColor }) => {
    return (
        <div className="feed-event-item">
            <div
                className="feed-event-icon"
                style={{ backgroundColor: iconColor }}
            />
            <div className="feed-event-content">
                <p className="feed-event-time">{time}</p>
                <p className="feed-event-separator">—</p>
                <p className="feed-event-text">{text}</p>
            </div>
        </div>
    )
}
