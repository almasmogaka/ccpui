import { Link } from "react-router"


const callouts = [
  {
    name: 'Desk and Office',
    description: 'Work from home accessories',
    imageSrc: 'https://tailwindcss.com/plus-assets/img/ecommerce-images/home-page-02-edition-01.jpg',
    imageAlt: 'Desk with leather desk pad, walnut desk organizer, wireless keyboard and mouse, and porcelain mug.',
    href: '#',
  },
  {
    name: 'Self-Improvement',
    description: 'Journals and note-taking',
    imageSrc: 'https://tailwindcss.com/plus-assets/img/ecommerce-images/home-page-02-edition-02.jpg',
    imageAlt: 'Wood table with porcelain mug, leather journal, brass pen, leather key ring, and a houseplant.',
    href: '#',
  },
  {
    name: 'Travel',
    description: 'Daily commute essentials',
    imageSrc: 'https://tailwindcss.com/plus-assets/img/ecommerce-images/home-page-02-edition-03.jpg',
    imageAlt: 'Collection of four insulated travel bottles on wooden shelf.',
    href: '#',
  },
]

export default function Home() {

  return (
    <>
      <div className="h-ffull">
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
          <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 h-full ">
            <div className="px-4 py-6 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-0">
              <dt className="text-sm/6 font-medium ">
                <div className="group relative">
                  <img src="https://tailwindcss.com/plus-assets/img/ecommerce-images/home-page-02-edition-01.jpg" alt="Desk with leather desk pad, walnut desk organizer, wireless keyboard and mouse, and porcelain mug." className="w-full rounded-lg bg-white object-cover group-hover:opacity-75 max-sm:h-80 sm:aspect-2/1 lg:aspect-square" />
                </div>
              </dt>
              <dd className="mt-1 text-sm/6 sm:col-span-2 sm:mt-0">
                <p>
                  Welcome to Madison Group Client Consent Portal    <br />

                  <i>Your privacy, your choice.</i>    <br />

                  At Madison Group, we value your trust and are committed to protecting your personal information.
                  This portal enables you to review and provide your consent on how your data may be used across our subsidiaries — including insurance, pensions, and investment services.
                  By updating your consent preferences, you help us serve you better while ensuring your rights and privacy are respected at all times.
                  <br />
                  <strong> How it works</strong>    <br />

                  1. Select your subsidiary below — choose the Madison company where you hold a policy, plan, or investment.    <br />
                  2. Review our Privacy Policy — understand how we collect and use your data.    <br />
                  3. Verify your identity — confirm your details securely.    <br />
                  4. Submit your consent — manage your preferences quickly and easily.    <br />

                  Your consent choices are securely stored and can be reviewed or updated at any time.
                  If you have products with more than one Madison company, please complete the process for each subsidiary.
                </p>  <p>
                  <strong>IMPORTANT:</strong> Consent is voluntary and may be withdrawn at any time by filling out the consent withdrawal form found on our Website and sending it to
                  <a href="mailto:dpo@madison.co.ke" target="_blank">dpo@madison.co.ke</a> OR by sending an email to <a href="mailto:dpo@madison.co.ke" target="_blank">dpo@madison.co.ke</a>.
                </p>
                <Link to={'/mlak'}
                className="mt-6 space-y-12 lg:grid lg:grid-cols-3 lg:space-y-0 lg:gap-x-6">
                  {callouts.map((callout) => (
                    <div key={callout.name} className="group relative">
                      <img
                        alt={callout.imageAlt}
                        src={callout.imageSrc}
                        className="w-full rounded-lg bg-white object-cover group-hover:opacity-75 max-sm:h-80 sm:aspect-2/1 lg:aspect-square"
                      />
                      <h3 className="mt-6 text-sm text-gray-500">
                        <a href={callout.href}>
                          <span className="absolute inset-0" />
                          {callout.name}
                        </a>
                      </h3>
                      <p className="text-base font-semibold text-gray-900">{callout.description}</p>
                    </div>
                  ))}
                </Link>
              </dd>
            </div>
          </div>
        </main>
      </div>
    </>
  )
}

