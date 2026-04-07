import './RampButton.css'

export const RampButton = ({ label, isActive, onClick }) => {
    return (
        <button
            className={`ramp-button ${isActive ? 'ramp-button--active' : ''}`}
            onClick={onClick}
        >
            {label}
        </button>
    )
}
