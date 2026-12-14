import { useEffect, useState } from 'react'

function Home() {
  const [message, setMessage] = useState('Loading...')

  useEffect(() => {
    fetch('/api/hello')
      .then((res) => {
        if (!res.ok) throw new Error('Request failed')
        return res.json() as Promise<{ message: string }>
      })
      .then((data) => setMessage(data.message))
      .catch(() => setMessage('Could not reach the server'))
  }, [])

  return (
    <main>
      <h1>Hi, my name is Kylah Moon</h1>
      <p>This is my page</p>
      <p>{message}</p>
    </main>
  )
}

export default Home