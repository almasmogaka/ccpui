import { useNavigate } from "react-router";

export default function ParentalConsent() {
    const navigate = useNavigate();

    const handleNext = () => {
        navigate('/mlak/exHostingConsent');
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
                                        <h2 className="text-base font-semibold leading-7 text-gray-900">Step 3: Parental Consent</h2>
                                        {/* <p className="mt-1 text-sm leading-6 text-gray-600">
                                            Select Policies to Provide Consent For
                                        </p> */}
                                    </div>

                                    <div className="bg-white">
                                        <div className="relative flex items-start pb-4">
                                            IMPORTANT: Consent is voluntary and may be withdrawn at any time by filling out the consent withdrawal form found on our Website and sending it to dpo@madison.co.ke OR by sending an email to dpo@madison.co.ke.

                                        </div>
                                        <div className="relative flex items-start pb-4">
                                            The Data Protection Laws require Madison Investment Managers to obtain the parental or legal guardians' consent where we process personal data belonging to a child (Any person under 18 years). If you have provided personal data belonging to a child, including beneficiaries and or next of kin, we require your consent as their parent or legal guardian.

                                        </div>
                                        <div className="relative flex items-start pb-4">
                                            <div className="space-y-4">
                                                By ticking "I AGREE", you confirm that you are the parent or legal guardian of the child whose personal data has been provided to Madison Investment Managers and that you consent to the processing of their personal data in accordance with our Privacy Notice.
                                            </div>
                                        </div>
                                        <div className="space-y-4 mb-4">
                                            <div className="flex items-center">
                                                <input defaultChecked id="agree" name="agree" type="radio"
                                                    className="h-4 w-4 border-gray-300 text-indigo-600 focus:ring-indigo-600"
                                                />
                                                <label htmlFor="agree" className="ml-3 block text-sm font-medium leading-6 text-gray-900">
                                                    I AGREE
                                                </label>
                                            </div>
                                            <div className="flex items-center">
                                                <input defaultChecked id="agree" name="agree" type="radio"
                                                    className="h-4 w-4 border-gray-300 text-indigo-600 focus:ring-indigo-600"
                                                />
                                                <label htmlFor="agree" className="ml-3 block text-sm font-medium leading-6 text-gray-900">
                                                    I DO NOT AGREE
                                                </label>
                                            </div>
                                            <div className="flex items-center">
                                                <input defaultChecked id="agree" name="agree" type="radio"
                                                    className="h-4 w-4 border-gray-300 text-indigo-600 focus:ring-indigo-600"
                                                />
                                                <label htmlFor="agree" className="ml-3 block text-sm font-medium leading-6 text-gray-900">
                                                    Not Applicable
                                                </label>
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

