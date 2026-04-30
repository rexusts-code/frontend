import { Bar } from 'react-chartjs-2'
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js'

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend)

interface BarChartProps {
  labels: string[]
  data: number[]
  label: string
  color: string
}

export function BarChart({ labels, data, label, color }: BarChartProps) {
  return <Bar data={{
    labels,
    datasets: [{ label, data, backgroundColor: color, borderWidth: 1 }]
  }} options={{
    responsive: true,
    plugins: { legend: { display: false } },
    scales: { y: { beginAtZero: true, grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#6b7280' } }, x: { grid: { display: false }, ticks: { color: '#6b7280' } } }
  }} />
}
