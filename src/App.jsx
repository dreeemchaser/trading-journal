import { useState } from 'react'
import './App.css'

const EMOTIONS = [
  { id: 'confident', label: 'Confident', emoji: '💪' },
  { id: 'calm',      label: 'Calm',      emoji: '😌' },
  { id: 'anxious',   label: 'Anxious',   emoji: '😰' },
  { id: 'fomo',      label: 'FOMO',      emoji: '😤' },
  { id: 'greedy',    label: 'Greedy',    emoji: '🤑' },
  { id: 'patient',   label: 'Patient',   emoji: '🧘' },
  { id: 'revenge',   label: 'Revenge',   emoji: '😡' },
  { id: 'neutral',   label: 'Neutral',   emoji: '😐' },
]

const EMPTY_FORM = {
  symbol: '', direction: 'long',
  entry: '', exit: '', size: '',
  emotion: '', notes: '', date: new Date().toISOString().slice(0, 10),
}

function pnl(trade) {
  const e = parseFloat(trade.entry), x = parseFloat(trade.exit), s = parseFloat(trade.size) || 1
  if (!e || !x) return null
  return trade.direction === 'long' ? (x - e) * s : (e - x) * s
}

function fmt(n) {
  if (n === null) return '—'
  return (n >= 0 ? '+' : '') + n.toFixed(2)
}

export default function App() {
  const [trades, setTrades] = useState([])
  const [form, setForm] = useState(EMPTY_FORM)
  const [showForm, setShowForm] = useState(false)
  const [editId, setEditId] = useState(null)
  const [expanded, setExpanded] = useState({})

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }))
  const toggleExpand = (id) => setExpanded(e => ({ ...e, [id]: !e[id] }))

  const openEdit = (trade) => {
    setEditId(trade.id)
    setForm({ symbol: trade.symbol, direction: trade.direction, entry: trade.entry, exit: trade.exit, size: trade.size, emotion: trade.emotion, notes: trade.notes, date: trade.date })
    setShowForm(false)
  }

  const cancelForm = () => { setShowForm(false); setEditId(null); setForm(EMPTY_FORM) }

  const saveTrade = () => {
    if (!form.symbol.trim()) return alert('Please enter a symbol.')
    if (editId) {
      setTrades(ts => ts.map(t => t.id === editId ? { ...form, id: editId } : t))
      setEditId(null)
    } else {
      setTrades(ts => [{ ...form, id: Date.now() }, ...ts])
    }
    setForm(EMPTY_FORM)
    setShowForm(false)
  }

  const totalPnl = trades.reduce((sum, t) => sum + (pnl(t) ?? 0), 0)
  const wins = trades.filter(t => (pnl(t) ?? 0) > 0).length

  return (
    <div className="app">
      <div className="header">
        <h1>Trading Journal</h1>
        <p>Track your trades and emotions</p>
      </div>

      {trades.length > 0 && (
        <div className="stats">
          <div className="stat-card">
            <div className="label">Total Trades</div>
            <div className="value">{trades.length}</div>
          </div>
          <div className="stat-card">
            <div className="label">Win Rate</div>
            <div className="value">{trades.length ? Math.round(wins / trades.length * 100) : 0}%</div>
          </div>
          <div className="stat-card">
            <div className="label">Total P&L</div>
            <div className={`value ${totalPnl >= 0 ? 'pos' : 'neg'}`}>{fmt(totalPnl)}</div>
          </div>
        </div>
      )}

      <div className="toolbar">
        <span className="section-label">{trades.length} {trades.length === 1 ? 'trade' : 'trades'}</span>
        <button className="btn-primary" onClick={() => { setShowForm(s => !s); setEditId(null); setForm(EMPTY_FORM) }}>
          {showForm ? 'Cancel' : '+ Log Trade'}
        </button>
      </div>

      {(showForm || editId) && (
        <div className="form-card">
          <h2>{editId ? 'Edit Trade' : 'New Trade'}</h2>
          <div className="form-grid">
            <div className="field">
              <label>Symbol</label>
              <input placeholder="e.g. AAPL, BTC" value={form.symbol} onChange={e => set('symbol', e.target.value.toUpperCase())} />
            </div>
            <div className="field">
              <label>Date</label>
              <input type="date" value={form.date} onChange={e => set('date', e.target.value)} />
            </div>
            <div className="field">
              <label>Direction</label>
              <div className="direction-toggle">
                <button className={form.direction === 'long' ? 'active-long' : ''} onClick={() => set('direction', 'long')}>Long</button>
                <button className={form.direction === 'short' ? 'active-short' : ''} onClick={() => set('direction', 'short')}>Short</button>
              </div>
            </div>
            <div className="field">
              <label>Size / Qty</label>
              <input type="number" placeholder="1" value={form.size} onChange={e => set('size', e.target.value)} />
            </div>
            <div className="field">
              <label>Entry Price</label>
              <input type="number" placeholder="0.00" value={form.entry} onChange={e => set('entry', e.target.value)} />
            </div>
            <div className="field">
              <label>Exit Price</label>
              <input type="number" placeholder="0.00" value={form.exit} onChange={e => set('exit', e.target.value)} />
            </div>
            <div className="field full">
              <label>How were you feeling?</label>
              <div className="emotion-grid">
                {EMOTIONS.map(em => (
                  <button
                    key={em.id}
                    className={`emotion-btn ${form.emotion === em.id ? 'selected' : ''}`}
                    onClick={() => set('emotion', form.emotion === em.id ? '' : em.id)}
                  >
                    {em.emoji} {em.label}
                  </button>
                ))}
              </div>
            </div>
            <div className="field full">
              <label>Notes</label>
              <textarea placeholder="What was your reasoning? What did you learn?" value={form.notes} onChange={e => set('notes', e.target.value)} />
            </div>
          </div>
          <div className="form-actions">
            <button className="btn-ghost" onClick={cancelForm}>Cancel</button>
            <button className="btn-primary" onClick={saveTrade}>{editId ? 'Update Trade' : 'Save Trade'}</button>
          </div>
        </div>
      )}

      <div className="trade-list">
        {trades.length === 0 && !showForm && (
          <div className="empty">
            <div className="empty-icon">📒</div>
            <p>No trades yet. Hit <strong>+ Log Trade</strong> to get started.</p>
          </div>
        )}
        {trades.map(t => {
          const p = pnl(t)
          const emotion = EMOTIONS.find(e => e.id === t.emotion)
          const isLong = t.direction === 'long'
          const isExpanded = expanded[t.id]
          const longNotes = t.notes && t.notes.length > 120
          return (
            <div className="trade-card" key={t.id}>
              <div className="trade-top">
                <div className={`trade-direction ${t.direction}`}>
                  {isLong ? 'LONG' : 'SHORT'}
                </div>
                <div className="trade-info">
                  <div className="symbol">{t.symbol}</div>
                  <div className="meta">
                    {t.entry && <span>Entry {t.entry}{t.exit ? ` → ${t.exit}` : ''}</span>}
                    {t.size && t.size !== '1' && <span>{t.size} units</span>}
                    {emotion && <span className="emotion-tag">{emotion.emoji} {emotion.label}</span>}
                  </div>
                </div>
                <div className="trade-right">
                  <div className={`trade-pnl ${p === null ? '' : p >= 0 ? 'pos' : 'neg'}`}>{fmt(p)}</div>
                  <div className="trade-date">{t.date}</div>
                </div>
              </div>

              {t.notes && (
                <div className="trade-notes-row">
                  <div className={`trade-notes ${longNotes && !isExpanded ? 'clamped' : ''}`}>{t.notes}</div>
                  {longNotes && (
                    <button className="read-more" onClick={() => toggleExpand(t.id)}>
                      {isExpanded ? 'Show less ↑' : 'Read more ↓'}
                    </button>
                  )}
                </div>
              )}

              <div className="trade-actions-row">
                <button className="btn-edit" onClick={() => openEdit(t)}>Edit</button>
                <button className="btn-remove" onClick={() => setTrades(ts => ts.filter(x => x.id !== t.id))}>Remove</button>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
