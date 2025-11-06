import SWOTBoard from '@/components/tools/SWOTBoard'

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 py-8">
      <h1 className="mb-8 text-center text-3xl font-bold">SWOT Analysis</h1>
      <SWOTBoard />
    </main>
  )
}
