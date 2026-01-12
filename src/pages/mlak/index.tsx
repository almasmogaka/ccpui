import { useNavigate } from "react-router";

export default function MLAK() {
    const navigate = useNavigate();

    const handleValidateAndContinue = () => {
        console.log("Validate and continue clicked");
        alert("Validate and continue clicked");
        navigate('/mlak/clientinfo');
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
                                <div className="grid grid-cols-1 gap-x-8 gap-y-8 md:grid-cols-3">
                                    <div className="px-4 sm:px-0">
                                        <h2 className="text-base font-semibold leading-7 text-gray-900">Step 1:</h2>
                                        <p className="mt-1 text-sm leading-6 text-gray-600">
                                            Personal Information
                                        </p>
                                    </div>

                                    <form className="bg-white">
                                        <div className="px-4 pb-5 sm:pb-6">
                                            <div className="grid max-w-2xl grid-cols-1 gap-x-6 gap-y-5 sm:grid-cols-6">
                                                <div className="sm:col-span-6">
                                                    <label htmlFor="idno" className="block text-sm font-medium leading-6 text-gray-900">
                                                        Nationa ID
                                                    </label>
                                                    <div className="mt-0">
                                                        <div className="flex rounded-md shadow-sm ring-1 ring-inset ring-gray-300 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-600 sm:max-w-md">
                                                          <input
                                                                id="idno"
                                                                name="idno"
                                                                type="number"
                                                                className="block flex-1 border-0 bg-transparent py-1.5 pl-1 text-gray-900 placeholder:text-gray-400 focus:ring-0 sm:text-sm sm:leading-6"
                                                            />
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className="sm:col-span-6">
                                                    <label htmlFor="telno" className="block text-sm font-medium leading-6 text-gray-900">
                                                        Phone Number
                                                    </label>
                                                    <div className="mt-0">
                                                        <div className="flex rounded-md shadow-sm ring-1 ring-inset ring-gray-300 focus-within:ring-2 focus-within:ring-inset focus-within:ring-indigo-600 sm:max-w-md">
                                                          <input
                                                                id="telno"
                                                                name="telno"
                                                                type="number"
                                                                className="block flex-1 border-0 bg-transparent py-1.5 pl-1 text-gray-900 placeholder:text-gray-400 focus:ring-0 sm:text-sm sm:leading-6"
                                                            />
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="flex items-center justify-center gap-x-6 border-t border-gray-900/10 px-4 py-4 sm:px-8">
                                            <button type="button" className="text-sm font-semibold leading-6 text-gray-900">
                                                Cancel
                                            </button>
                                            <button onClick={handleValidateAndContinue}
                                                type="submit"
                                                className="rounded-md bg-indigo-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                                            >
                                                Validate & Continue
                                            </button>
                                        </div>
                                    </form>
                                </div>
                            </div>
                        </div>
                    </div>
                </main>
            </div>
        </>
    )
}

