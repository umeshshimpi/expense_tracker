import { useState, useEffect } from 'react'
import { api } from '../api'
import { CategoryStats } from '../types'

function StatsPanel() {
  const [stats, setStats] = useState<CategoryStats[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadStats()
  }, [])

  const loadStats = async () => {
    try {
      setLoading(true)
      const data = await api.getStats()
      setStats(data)
    } catch (err) {
      console.error('Failed to load stats:', err)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="stats-panel">
        <h3>Statistics</h3>
        <div className="loading">Loading...</div>
      </div>
    )
  }

  if (stats.length === 0) {
    return (
      <div className="stats-panel">
        <h3>Statistics</h3>
        <p className="empty-state">No data yet</p>
      </div>
    )
  }

  const totalAmount = stats.reduce((sum, stat) => sum + stat.total, 0)

  return (
    <div className="stats-panel">
      <h3>Statistics by Category</h3>
      <div className="stats-list">
        {stats.map((stat) => {
          const percentage = totalAmount > 0 ? (stat.total / totalAmount) * 100 : 0
          return (
            <div key={stat.category} className="stat-item">
              <div className="stat-header">
                <span className={`category-badge category-${stat.category.toLowerCase()}`}>
                  {stat.category}
                </span>
                <span className="stat-count">{stat.count} items</span>
              </div>
              <div className="stat-amount">${stat.total.toFixed(2)}</div>
              <div className="stat-bar">
                <div
                  className="stat-bar-fill"
                  style={{ width: `${percentage}%` }}
                ></div>
              </div>
              <div className="stat-meta">
                <span>{percentage.toFixed(1)}% of total</span>
                <span>Avg: ${stat.average.toFixed(2)}</span>
              </div>
            </div>
          )
        })}
      </div>
      <div className="stats-total">
        <strong>Grand Total:</strong> ${totalAmount.toFixed(2)}
      </div>
    </div>
  )
}

export default StatsPanel
