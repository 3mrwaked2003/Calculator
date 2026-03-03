import { useReducer, useState } from 'react'
import './App.css'
import ResultReducer from './reducers/resultReducer'





function App() {

  const [FirstNamberInput, setFirstNamberInput] = useState("")
  const [SecondNamberInput, setSecondNamberInput] = useState("")
  const [Result2, dispatch] = useReducer(ResultReducer, 0)

  function handelSumClick() {

    dispatch({
      type: "Sum", payload: {
        FirstNamber: FirstNamberInput,
        SecondNamber: SecondNamberInput
      }
    })
  }
  function handelSubtrackClick() {

    dispatch({
      type: "Subtrack",
      payload: {
        FirstNamber: FirstNamberInput,
        SecondNamber: SecondNamberInput
      }
    })
  }
  function handelMulltipyClick() {

    dispatch({
      type: "Mulltipy", payload: {
        FirstNamber: FirstNamberInput,
        SecondNamber: SecondNamberInput
      }
    })
  }
  function handelDivideClick() {

    dispatch({
      type: "Divide", payload: {
        FirstNamber: FirstNamberInput,
        SecondNamber: SecondNamberInput
      }
    })
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-indigo-500 to-purple-600 flex items-center justify-center p-4">

      <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl p-8 space-y-6">

        <h1 className="text-2xl font-bold text-center text-gray-800">
          Simple Calculator
        </h1>

        {/* inputs */}
        <div className="space-y-4">
          <div className="flex flex-col">
            <label className="text-sm font-medium text-gray-600 mb-1">
              First Number
            </label>
            <input
              type="number"
              className="border border-gray-300 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
              placeholder="Enter first number"
              value={FirstNamberInput}

              onChange={(e) => {
                setFirstNamberInput(e.target.value)
              }}
            />
          </div>

          <div className="flex flex-col">
            <label className="text-sm font-medium text-gray-600 mb-1">
              Second Number
            </label>
            <input
              type="number"
              className="border border-gray-300 rounded-xl px-4 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500 transition"
              placeholder="Enter second number"
              value={SecondNamberInput}
              onChange={(e) => {
                setSecondNamberInput(e.target.value)
              }}
            />
          </div>
        </div>

        {/* buttons */}
        <div className="grid grid-cols-2 gap-4">
          <button onClick={handelSumClick} className="bg-indigo-500 hover:bg-indigo-600 text-white py-2 rounded-xl transition duration-300 shadow-md">
            Sum
          </button>

          <button onClick={handelSubtrackClick} className="bg-red-500 hover:bg-red-600 text-white py-2 rounded-xl transition duration-300 shadow-md">
            Subtract
          </button>

          <button onClick={handelMulltipyClick} className="bg-green-500 hover:bg-green-600 text-white py-2 rounded-xl transition duration-300 shadow-md">
            Multiply
          </button>

          <button onClick={handelDivideClick} className="bg-yellow-500 hover:bg-yellow-600 text-white py-2 rounded-xl transition duration-300 shadow-md">
            Divide
          </button>
        </div>

        {/* result */}
        <div className="bg-gray-100 rounded-xl p-4 text-center">
          <p className="text-gray-500 text-sm">Result</p>
          <h2 className="text-2xl font-bold text-gray-800 mt-1">
            {Result2}
          </h2>
        </div>

      </div>

    </div>
  )
}

export default App