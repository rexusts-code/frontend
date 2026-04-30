import { useMemo } from 'react'
import type { ChartOptions, ChartData } from 'chart.js'

interface UseChartReturn {
  options: ChartOptions<'line' | 'bar' | 'pie' | 'doughnut'>
  setResponsive: (responsive: boolean) => void
  setMaintainAspectRatio: (maintain: boolean) => void
}

export function useChart(
  type: 'line' | 'bar' | 'pie' | 'doughnut' = 'line'
): UseChartReturn {
  const options = useMemo<ChartOptions<'line' | 'bar' | 'pie' | 'doughnut'>>(
    () => ({
      responsive: true,
      maintainAspectRatio: true,
      plugins: {
        legend: {
          display: type !== 'line' && type !== 'bar',
          position: 'top' as const,
        },
        tooltip: {
          enabled: true,
          mode: 'index',
          intersect: false,
        },
      },
      scales:
        type === 'line' || type === 'bar'
          ? {
              y: {
                beginAtZero: true,
                grid: {
                  display: true,
                  color: 'rgba(0, 0, 0, 0.1)',
                },
              },
              x: {
                grid: {
                  display: false,
                },
              },
            }
          : {},
    }),
    [type]
  )

  return {
    options,
    setResponsive: () => {},
    setMaintainAspectRatio: () => {},
  }
}

export function createChartData(
  labels: string[],
  datasets: {
    label: string
    data: number[]
    backgroundColor?: string | string[]
    borderColor?: string | string[]
    fill?: boolean
  }[]
): ChartData<'line' | 'bar' | 'pie' | 'doughnut'> {
  return {
    labels,
    datasets,
  }
}
