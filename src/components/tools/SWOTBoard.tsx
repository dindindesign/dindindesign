'use client'

import { useState } from 'react'
import { PlusIcon, TrashIcon } from '@heroicons/react/24/solid'

type SWOTCategory = 'Strengths' | 'Weaknesses' | 'Opportunities' | 'Threats'

const categories: SWOTCategory[] = [
  'Strengths',
  'Weaknesses',
  'Opportunities',
  'Threats',
]

export default function SWOTBoard() {
  const [swotData, setSwotData] = useState<Record<SWOTCategory, string[]>>({
    Strengths: [],
    Weaknesses: [],
    Opportunities: [],
    Threats: [],
  })

  const [inputValues, setInputValues] = useState<Record<SWOTCategory, string>>({
    Strengths: '',
    Weaknesses: '',
    Opportunities: '',
    Threats: '',
  })

  const [conclusion, setConclusion] = useState('')

  const addPoint = (category: SWOTCategory) => {
    const trimmedInput = inputValues[category].trim()
    if (trimmedInput === '') return

    setSwotData((prev) => ({
      ...prev,
      [category]: [...prev[category], trimmedInput],
    }))

    setInputValues((prev) => ({ ...prev, [category]: '' }))
  }

  const removePoint = (category: SWOTCategory, index: number) => {
    setSwotData((prev) => ({
      ...prev,
      [category]: prev[category].filter((_, idx) => idx !== index),
    }))
  }

  const generateConclusion = () => {
    const { Strengths, Weaknesses, Opportunities, Threats } = swotData

    setConclusion(`
      This SWOT analysis identifies strengths such as ${Strengths.join(', ') || 'none'}, 
      weaknesses including ${Weaknesses.join(', ') || 'none'}, 
      opportunities like ${Opportunities.join(', ') || 'none'}, 
      and potential threats such as ${Threats.join(', ') || 'none'}. 
      Leveraging strengths and addressing weaknesses can help capitalize on opportunities while mitigating threats.
    `)
  }

  return (
    <div className="mx-auto max-w-6xl">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {categories.map((category) => (
          <div key={category} className="rounded bg-white p-4 shadow">
            <h2 className="mb-3 text-xl font-semibold">{category}</h2>
            <ul className="mb-4 space-y-2">
              {swotData[category].map((point, idx) => (
                <li
                  key={idx}
                  className="flex items-center justify-between rounded bg-gray-100 p-2"
                >
                  <span>{point}</span>
                  <button
                    onClick={() => removePoint(category, idx)}
                    className="text-red-500 hover:text-red-700"
                  >
                    <TrashIcon className="h-5 w-5" />
                  </button>
                </li>
              ))}
            </ul>
            <div className="flex">
              <input
                type="text"
                value={inputValues[category]}
                onChange={(e) =>
                  setInputValues((prev) => ({
                    ...prev,
                    [category]: e.target.value,
                  }))
                }
                placeholder={`Add ${category.toLowerCase()}...`}
                className="flex-grow rounded-l border px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
              <button
                onClick={() => addPoint(category)}
                className="flex items-center rounded-r bg-blue-500 px-4 text-white hover:bg-blue-600"
              >
                <PlusIcon className="h-5 w-5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 text-center">
        <button
          onClick={generateConclusion}
          className="rounded bg-green-500 px-6 py-2 text-white hover:bg-green-600"
        >
          Generate Conclusion
        </button>

        {conclusion && (
          <div className="mt-6 rounded bg-gray-100 p-4 shadow">
            <h3 className="mb-2 text-xl font-semibold">Conclusion</h3>
            <p>{conclusion}</p>
          </div>
        )}
      </div>
    </div>
  )
}
