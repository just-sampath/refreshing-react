import { useCallback, useEffect, useState, useRef } from 'react';
import './App.css';

function App() {
  const [password, setPassword] = useState("password");
  const [passLen, setPassLen] = useState(8);
  const [includeNumbers, setIncludeNumbers] = useState(false);
  const [includeSymbols, setIncludeSymbols] = useState(false);
  const passwordRef = useRef(null);

  const generatePassword = useCallback(() => {
    const alphabets = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const numbers = "0123456789";
    const symbols = "!@#$%^&*()_+~`|}{[]:;?><,./-=";
    let characterSet = alphabets;
    if (includeNumbers) characterSet += numbers;
    if (includeSymbols) characterSet += symbols;

    let generatedPassword = "";
    for (let i = 0; i < passLen; i++) {
      const randomIndex = Math.floor(Math.random() * characterSet.length);
      generatedPassword += characterSet[randomIndex];
    }
    setPassword(generatedPassword);
  }, [passLen, includeNumbers, includeSymbols]);

  useEffect(() => {
    generatePassword();
  }, [passLen, includeNumbers, includeSymbols]);

  const copyPassword = () => {
    window.navigator.clipboard.writeText(password);
    passwordRef.current?.select();
  };

  return (
    <div className="w-full max-w-md mx-auto shadow-lg rounded-xl px-8 py-6 my-8 bg-gray-800 text-emerald-500 border border-gray-700">
      <h1 className='text-white text-center my-4 text-3xl font-extrabold tracking-wide'>Password Generator</h1>

      <div className="flex shadow-md rounded-lg overflow-hidden mb-6 bg-gray-700 border border-gray-600">
        <input
          type="text"
          value={password}
          className="outline-none w-full py-3 px-4 bg-transparent text-white font-mono text-lg placeholder-gray-400"
          placeholder="Password"
          readOnly
          ref={passwordRef}
        />
        <button
          onClick={copyPassword}
          className='outline-none bg-emerald-600 text-white px-5 py-2 shrink-0 hover:bg-emerald-700 font-bold transition-colors duration-200'
        >
          Copy
        </button>
      </div>

      <div className='flex flex-col gap-y-4'>
        <div className='flex items-center gap-x-4 bg-gray-700 p-3 rounded-lg border border-gray-600'>
          <input
            type="range"
            min={8}
            max={30}
            value={passLen}
            className='cursor-pointer w-full accent-emerald-500 h-2 bg-gray-600 rounded-lg appearance-none'
            onChange={(e) => { setPassLen(Number(e.target.value)) }}
          />
          <label className='whitespace-nowrap text-emerald-400 font-semibold w-20 text-right'>Length: {passLen}</label>
        </div>

        <div className="flex items-center justify-between gap-x-4">
          <div className="flex items-center gap-x-3 w-full bg-gray-700 p-3 rounded-lg border border-gray-600 hover:bg-gray-600 transition-colors">
            <input
              type="checkbox"
              checked={includeNumbers}
              id="numberInput"
              onChange={() => {
                setIncludeNumbers((prev) => !prev);
              }}
              className="w-5 h-5 accent-emerald-500 cursor-pointer rounded focus:ring-emerald-500"
            />
            <label htmlFor="numberInput" className='cursor-pointer text-emerald-200 font-medium select-none flex-1'>Numbers</label>
          </div>

          <div className="flex items-center gap-x-3 w-full bg-gray-700 p-3 rounded-lg border border-gray-600 hover:bg-gray-600 transition-colors">
            <input
              type="checkbox"
              checked={includeSymbols}
              id="characterInput"
              onChange={() => {
                setIncludeSymbols((prev) => !prev)
              }}
              className="w-5 h-5 accent-emerald-500 cursor-pointer rounded focus:ring-emerald-500"
            />
            <label htmlFor="characterInput" className='cursor-pointer text-emerald-200 font-medium select-none flex-1'>Symbols</label>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
