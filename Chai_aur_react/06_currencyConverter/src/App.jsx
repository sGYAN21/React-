import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import { InputBox } from './components'
import useCurrencyInfo from './hooks/useCurrencyInfo'
import './App.css'

function App() {
    const [amount,setAmount] = useState(0)
    const [from,setFrom] = useState("usd")
    const [to,setTo] = useState("inr")
    const [convertedAmount, setConvertedAmount] = useState({})

    const CurrencyInfo = useCurrencyInfo(from)
    const options= Object.keys(CurrencyInfo)
    const swap = ()=>{
      setFrom(to)
      setTo(from)
      setConvertedAmount(amount)
      setAmount(convertedAmount)
    }
  const conver=()=> { setConvertedAmount(amount *CurrencyInfo[to])}
    return (
        <div
            className="w-full h-screen relative flex-wrap justify-center items-center bg-cover bg-no-repeat"
            style={{
                backgroundImage: `url('https://images.pexels.com/photos/19394170/pexels-photo-19394170.jpeg')`,
                // backgroundSize:'cover',
                // backgroundPosition:'center center',
                // width:'100vw',
                // height: '95vh'
            }}
        >
            <div className="w-full">
              <img className="absolute top-78 left-80 w-75 h-75 border-5 rounded-3xl object-cover" src="https://images.pexels.com/photos/4968636/pexels-photo-4968636.jpeg" alt="money "/>
                <div className="w-full absolute top-80 right-100 max-w-md mx-auto border border-gray-60 rounded-lg p-5 backdrop-blur-sm bg-white/30">
                    <form
                        onSubmit={(e) => {
                            e.preventDefault();
                            conver()
                           
                        }}
                    >
                        <div className="w-full mb-1">
                            <InputBox
                                label="From"
                                amount={amount}
                                currencyOption={options}
                                onCurrencyChange={(currency=>setAmount(amount))}
                                selectCurrency={from}
                                onAmountChange={(amount)=>setAmount(amount)}
                            />
                        </div>
                        <div className="relative w-full h-0.5">
                            <button
                                type="button"
                                className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 border-2 border-white rounded-md bg-blue-600 text-white px-2 py-0.5"
                             onClick={swap}   
                            >
                                swap
                            </button>
                        </div>
                        <div className="w-full mt-1 mb-4">
                            <InputBox
                                label="To"
                                amount={convertedAmount}
                                currencyOption={options}
                                onCurrencyChange={(currency)=> setTo(currency)}
                                selectCurrency={to}
                                amountDisable
                                
                            />
                        </div>
                        <button type="submit" className="w-full bg-blue-600 text-white px-4 py-3 rounded-lg">
                          Convert {from.toUpperCase()} to{to.toUpperCase()}
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}

export default App
