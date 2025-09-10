
import { useState } from 'react'

export default function Calculator() {
  const [price, setPrice] = useState('')
  const [result, setResult] = useState(null)
  const [email, setEmail] = useState('')
  const [sending, setSending] = useState(false)
  const [message, setMessage] = useState('')

  const calculate = () => {
    if (!price) return
    const legalFee = 1200
    const tax = price * 0.013
    setResult({
      price,
      legalFee,
      tax,
      total: parseFloat(price) + legalFee + tax
    })
  }

  const sendEmail = async () => {
    if (!result || !email) return
    setSending(true)
    const res = await fetch('/api/sendEstimate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, result })
    })
    const data = await res.json()
    setSending(false)
    if (res.ok) setMessage('Email sent! Check your inbox.')
    else setMessage('Error: ' + data.error)
  }

  return (
    <div className="w-full max-w-md bg-gray-900 p-6 rounded-lg shadow-lg">
      <h2 className="text-xl mb-4 font-semibold">Closing Costs Calculator</h2>
      <input
        type="number"
        placeholder="Enter price"
        value={price}
        onChange={e => setPrice(e.target.value)}
        className="w-full mb-4 p-2 rounded bg-gray-800 text-white"
      />
      <button onClick={calculate} className="w-full p-2 bg-white text-black rounded">Calculate</button>
      {result && (
        <div className="mt-4 space-y-2">
          <p>Price: ${result.price}</p>
          <p>Legal Fee: ${result.legalFee}</p>
          <p>Land Transfer Tax: ${result.tax.toFixed(2)}</p>
          <p className="font-bold">Total: ${result.total.toFixed(2)}</p>
          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            className="w-full mt-4 p-2 rounded bg-gray-800 text-white"
          />
          <button onClick={sendEmail} disabled={sending} className="w-full p-2 mt-2 bg-white text-black rounded">
            {sending ? 'Sending...' : 'Email PDF'}
          </button>
          {message && <p className="mt-2 text-sm">{message}</p>}
        </div>
      )}
    </div>
  )
}
