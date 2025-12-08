import { useState, useEffect } from 'react';
import { InputBox } from './components';
import useCurrencyInfo from './hooks/useCurrencyInfo';

function App() {
  const [to, setTo] = useState('usd');
  const [from, setFrom] = useState('inr');
  const [toAmount, setToAmount] = useState(0);
  const [fromAmount, setFromAmount] = useState(0);

  const currencyInfo = useCurrencyInfo(from);
  const options = Object.keys(currencyInfo);

  useEffect(() => {
    if (currencyInfo[to]) {
      setToAmount(fromAmount * currencyInfo[to]);
    }
  }, [fromAmount, to, from, currencyInfo]);

  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-emerald-400 via-emerald-500 to-teal-600 p-5"
      style={{ backgroundImage: `url('https://images.pexels.com/photos/843700/pexels-photo-843700.jpeg')` }}>
      <div className="w-full max-w-md bg-white/95 backdrop-blur-sm rounded-3xl shadow-2xl p-8">
        <h1 className='text-4xl font-extrabold text-center mb-8 bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent'>Currency Converter</h1>
        <div className="flex flex-col gap-4">
          <InputBox
            label="From"
            amount={fromAmount}
            onAmountChange={setFromAmount}
            selectedCurrency={from}
            onChangeCurrency={setFrom}
            currencyOptions={options}
          />
          <InputBox
            label="To"
            disabled={true}
            amount={toAmount}
            onAmountChange={setToAmount}
            selectedCurrency={to}
            onChangeCurrency={setTo}
            currencyOptions={options}
          />
        </div>
      </div>
    </div>
  );
};

export default App;
