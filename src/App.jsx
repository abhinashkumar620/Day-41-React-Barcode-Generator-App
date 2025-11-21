import React, { useState } from 'react'
import Barcode from 'react-barcode'

const App = () => {

  const [value, setValue] = useState('')
  return (
    <>

      <div className="h-screen flex items-center justify-center bg-gray-300">
        <div className="bg-white rounded-lg p-8 w-99 shadow-lg flex flex-col items-center">
          <h2 className="text-2xl font-bold text-indigo-500 mb-4 underline">Barcode Generator</h2>
          <input
            type="text"
            value={value}
            onChange={(e) => setValue(e.target.value.trim())}
            className="border p-3 border-gray-500 rounded w-full mb-4"
            placeholder="Enter text here"
          />
          <Barcode value={value} className="w-full" />
        </div>
      </div>

    </>
  )
}

export default App
