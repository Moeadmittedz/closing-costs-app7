
import Head from 'next/head'
import Calculator from '../components/Calculator'

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center p-6">
      <Head>
        <title>Exilex Closing Costs Calculator</title>
      </Head>
      <header className="flex items-center space-x-4 mb-8">
        <img src="/logo.png" alt="Exilex Logo" className="h-12" />
        <h1 className="text-2xl font-bold">Exilex Legal Professional Corporation</h1>
      </header>
      <Calculator />
      <footer className="mt-10 text-sm text-gray-400">
        Contact us: info@exilex.com
      </footer>
    </div>
  )
}
