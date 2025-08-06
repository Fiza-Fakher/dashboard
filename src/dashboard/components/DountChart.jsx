import React from 'react'
import { Doughnut } from 'react-chartjs-2'
import { Chart as ChartJS, ArcElement } from 'chart.js'

ChartJS.register(ArcElement)

function DountChart() {
  return (
    <Doughnut
      data={{
        labels: ['A', 'B', 'C'],
        datasets: [
          {
            data: [200, 700, 300],
            backgroundColor: [
              'rgba(255, 99, 132, 0.6)',
              'rgba(54, 162, 235, 0.6)',
              'rgba(255, 206, 86, 0.6)',
            ],
          },
        ],
      }}
    />
  )
}

export default DountChart
