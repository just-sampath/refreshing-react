function InputBox({
    label = "Default Label",
    disabled = false,
    amount = 0,
    onAmountChange,
    selectedCurrency = "usd",
    onChangeCurrency,
    currencyDisabled = false,
    currencyOptions = ["usd"]
}) {

    return (
        <div className='bg-white p-5 rounded-2xl border-2 border-gray-200 hover:border-emerald-400 transition-all duration-300 hover:shadow-md text-sm flex'>
            <div className='w-1/2'>
                <label className='text-gray-500 font-semibold mb-2 inline-block uppercase text-xs tracking-wide' htmlFor="">{label}</label>
                <input
                    type="number"
                    className="outline-none w-full bg-transparent py-1.5 text-lg font-semibold text-gray-900 placeholder-gray-400 disabled:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-70"
                    placeholder="Amount"
                    disabled={disabled}
                    value={amount}
                    onChange={(e) => onAmountChange && onAmountChange(Number(e.target.value))}
                />
            </div>
            <div className="w-1/2 flex flex-wrap justify-end text-right">
                <p className="mb-2 w-full text-gray-500 font-semibold uppercase text-xs tracking-wide">Currency Type</p>
                <select
                    className="rounded-lg px-2 py-1.5 bg-gray-100 hover:bg-gray-50 border border-gray-300 hover:border-emerald-500 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200 cursor-pointer outline-none font-semibold text-gray-900 uppercase transition-all duration-200"
                    value={selectedCurrency}
                    onChange={(e) => onChangeCurrency && onChangeCurrency(e.target.value)}
                    disabled={currencyDisabled}
                >
                    {currencyOptions.map((currency) => <option key={currency} value={currency}>{currency}</option>)}
                </select>
            </div>
        </div>
    );
};

export default InputBox;
