import { useState } from 'react'
import './CenterArea.css'
import { StatusIndicator } from '../../StatusIndicator/StatusIndicator'
import { StatusTimer } from '../../StatusTimer/StatusTimer'
import { ProductionChart } from '../../ProductionChart/ProductionChart'

export const CenterArea = () => {
    const [activeStatus] = useState('moving')

    const statusText = {
        moving: 'Em Movimento',
        home: 'Home',
        sleep: 'Sleep'
    }

    const chartData = [
        { time: '-4h', rate: 12 },
        { time: '-3.5h', rate: 15 },
        { time: '-3h', rate: 22 },
        { time: '-2.5h', rate: 18 },
        { time: '-2h', rate: 25 },
        { time: '-1.5h', rate: 22 },
        { time: '-1h', rate: 15 },
        { time: '-0.5h', rate: 18 },
        { time: 'Agora', rate: 18 }
    ]

    return (
        <main className="center-area">
            <div className="center-area-status">
                <StatusIndicator activeStatus={activeStatus} />
                <StatusTimer activeStatus={activeStatus} statusText={statusText[activeStatus]} />
            </div>

            <div className="center-area-chart">
                <ProductionChart
                    data={chartData}
                    targetRate={14}
                    currentRate={18}
                />
            </div>
        </main>
    )
}
