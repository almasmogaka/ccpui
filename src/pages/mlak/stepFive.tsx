import { useNavigate } from "react-router";

export default function MarketingConsent() {
    const navigate = useNavigate();

    const handleNext = () => {
        navigate('/mlak');
    };

    return (
        <>
            <div className="h-full">
                <header className="relative bg-[#042d6c] after:pointer-events-none after:absolute after:inset-x-0 after:inset-y-0 after:border-y after:border-white/10">
                    <div className="mx-auto max-w-7xl h-32 flex justify-between items-center">
                        <div className="flex items-center">
                            <img
                                alt="Your Company"
                                src="/logo.png"
                                className=""
                            />
                        </div>
                        <div className='flex text-white text-xl ml-2'>
                            <div>Terms & Conditions</div>
                            <div className='ml-2'>Privacy Notice</div>
                        </div>
                    </div>
                </header>
                <main className='h-full'>
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-full ">
                        <div className="divide-y divide-gray-200 overflow-hidden rounded-lg bg-white shadow">
                            <div className="px-4 py-5 sm:px-6">
                                Madison Group Consent Collection Platform (Madison Life Assurance Kenya)
                                {/* Content goes here */}
                                {/* We use less vertical padding on card headers on desktop than on body sections */}
                            </div>
                            <div className="px-4 py-5 sm:p-6">
                                <div className="grid grid-cols-1">
                                    <div className="px-4 sm:px-0">
                                        <h2 className="text-base font-semibold leading-7 text-gray-900">
                                            Step 5: Marketing Consent & Declaration
                                        </h2>
                                    </div>

                                    <div className="bg-white">
                                        <div className="relative flex items-start pb-4">
                                            Madison Investment Managers operates under Madison Group Limited, a locally owned financial services holding company alongside other subsidiaries...
                                        </div>
                                        <div className="space-y-4 mb-4">
                                            <div className="flex items-center">
                                                <input defaultChecked id="agree" name="agree" type="radio"
                                                    className="h-4 w-4 border-gray-300 text-indigo-600 focus:ring-indigo-600"
                                                />
                                                <label htmlFor="agree" className="ml-3 block text-sm font-medium leading-6 text-gray-900">
                                                    YES, I agree
                                                </label>
                                            </div>
                                            <div className="flex items-center">
                                                <input defaultChecked id="agree" name="agree" type="radio"
                                                    className="h-4 w-4 border-gray-300 text-indigo-600 focus:ring-indigo-600"
                                                />
                                                <label htmlFor="agree" className="ml-3 block text-sm font-medium leading-6 text-gray-900">
                                                    NO, I do not agree
                                                </label>
                                            </div>
                                            <div className="relative flex items-start pb-4">
                                                <div className="flex h-6 items-center">
                                                    <input
                                                        id="ack"
                                                        name="ack"
                                                        type="checkbox"
                                                        aria-describedby="ack-description"
                                                        className="h-4 w-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-600"
                                                    />
                                                </div>
                                                <div className="ml-3 text-sm leading-6">
                                                    <label htmlFor="ack" className="font-medium text-gray-900">
                                                        I acknowledge that I have read and understood the Privacy Statement and agree under my own free will.
                                                    </label>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="flex items-center justify-center gap-x-6 border-t border-gray-900/10 px-4 py-4 sm:px-8">
                                            <button type="button" className="text-sm font-semibold leading-6 text-gray-900">
                                                Previous
                                            </button>
                                            <button onClick={handleNext}
                                                type="submit"
                                                className="rounded-md bg-indigo-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                                            >
                                                Next
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </main>
            </div>
        </>
    )
}

