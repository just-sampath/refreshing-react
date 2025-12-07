export function Card({ cardName = "Card X", cardDescription = "Description" }) {
    return (
        <>
            <div className="block flex-auto max-w-sm rounded overflow-hidden shadow-lg bg-white m-4">
                <div className="bg-teal-400">
                    <div className="font-bold text-xl mb-2 text-white">{cardName}</div>
                    <p className="text-gray-700 text-base">
                        {cardDescription}
                    </p>
                </div>
            </div>
        </>
    );
}
