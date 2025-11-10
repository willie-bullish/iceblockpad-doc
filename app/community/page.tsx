import Link from 'next/link'

export default function Community() {
  return (
    <div className="pb-8">
      <h1 className="text-3xl sm:text-4xl font-bold mb-6">Community</h1>
      
      <div className="prose dark:prose-invert">
        <p className="text-lg sm:text-xl mb-6">
          Join the growing ICE-BLOCKPAD community and stay connected with our team, developers, and fellow community members. 
          We believe in building together and value every member's contribution to our ecosystem.
        </p>

        <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg mb-8">
          <h3 className="text-blue-800 dark:text-blue-300">Why Join Our Community?</h3>
          <ul className="mt-2">
            <li>Get the latest updates and announcements first</li>
            <li>Participate in governance decisions</li>
            <li>Access exclusive events and giveaways</li>
            <li>Connect with like-minded blockchain enthusiasts</li>
            <li>Provide feedback that shapes our platform's future</li>
          </ul>
        </div>

        <h2>Official Social Channels</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <a 
            href="https://twitter.com/ice_blockpad" 
            target="_blank" 
            rel="noopener noreferrer"
            className="p-6 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors"
          >
            <div className="flex items-center">
              <div className="w-12 h-12 bg-blue-400 rounded-full flex items-center justify-center text-white">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path>
                </svg>
              </div>
              <div className="ml-4">
                <h3 className="text-xl font-semibold mb-1">Twitter</h3>
                <p className="text-gray-600 dark:text-gray-400">@ice_blockpad</p>
                <p className="mt-2">Follow us for the latest news, updates, and announcements</p>
              </div>
            </div>
          </a>
          
          <a 
            href="https://t.me/ice_blockpad" 
            target="_blank" 
            rel="noopener noreferrer"
            className="p-6 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors"
          >
            <div className="flex items-center">
              <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-white">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21.198 2.433a2.242 2.242 0 0 0-1.022.215l-8.609 3.33c-2.068.8-4.133 1.598-5.724 2.21a405.15 405.15 0 0 1-2.849 1.09c-.42.147-.99.332-1.473.901-.728.968.193 1.798.919 2.286 1.61.516 3.275 1.009 4.654 1.472.846 1.467 1.618 2.92 2.286 4.347.613 1.308 1.629 1.338 2.321.331.586-.89.885-1.286 1.332-1.922l8.16-10.542a.75.75 0 0 0-.515-1.222l.011-.001z"></path>
                </svg>
              </div>
              <div className="ml-4">
                <h3 className="text-xl font-semibold mb-1">Telegram</h3>
                <p className="text-gray-600 dark:text-gray-400">t.me/ice_blockpad</p>
                <p className="mt-2">Join our main community chat for discussions and support</p>
              </div>
            </div>
          </a>
          
          <a 
            href="https://discord.gg/FfHptYWHtp
" 
            target="_blank" 
            rel="noopener noreferrer"
            className="p-6 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors"
          >
            <div className="flex items-center">
              <div className="w-12 h-12 bg-indigo-600 rounded-full flex items-center justify-center text-white">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 11.24V17.97m6-6.73V17.97M3 5.97l1.63 10c.24 1.5 1.5 2.63 3 2.63h8.74c1.5 0 2.76-1.13 3-2.63l1.63-10"></path>
                  <path d="M7.5 20.97c0 1 .5 2 2 2h5c1.5 0 2-1 2-2"></path>
                </svg>
              </div>
              <div className="ml-4">
                <h3 className="text-xl font-semibold mb-1">Discord</h3>
                <p className="text-gray-600 dark:text-gray-400">ICE-BLOCKPAD discord</p>
                <p className="mt-2">Join our Discord server for technical discussions and developer support</p>
              </div>
            </div>
          </a>          
          <a 
            href="https://www.youtube.com/@ICE-BLOCKPAD" 
            target="_blank" 
            rel="noopener noreferrer"
            className="p-6 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors"
          >
            <div className="flex items-center">
              <div className="w-12 h-12 bg-red-600 rounded-full flex items-center justify-center text-white">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path>
                  <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon>
                </svg>
              </div>
              <div className="ml-4">
                <h3 className="text-xl font-semibold mb-1">YouTube</h3>
                <p className="text-gray-600 dark:text-gray-400">youtube.com/c/iceblockpad</p>
                <p className="mt-2">Watch tutorials, AMAs, and project demonstrations</p>
              </div>
            </div>
          </a>
        </div>

        <h2>Community Programs</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
            <h3 className="text-lg font-semibold">Ambassador Program (Opening Soon)</h3>
            <p className="mt-2">Represent ICE-BLOCKPAD in your region and help grow our community while earning rewards.</p>
            <a href="#" className="text-blue-600 dark:text-blue-400 hover:underline mt-2 inline-block">Learn more →</a>
          </div>
        </div>

        <h2>Community Events (Upcoming)</h2>
        <div className="table-responsive mb-8">
          <table>
            <thead>
              <tr>
                <th>Event</th>
                <th>Frequency</th>
                <th>Platform</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Community AMA</td>
                <td>Bi-weekly</td>
                <td>Discord & Telegram</td>
              </tr>
              <tr>
                <td>Developer Workshops</td>
                <td>Monthly</td>
                <td>Discord & YouTube</td>
              </tr>
              <tr>
                <td>Governance Calls</td>
                <td>Monthly</td>
                <td>Discord</td>
              </tr>
              <tr>
                <td>Trading Competitions</td>
                <td>Quarterly</td>
                <td>DEX Platform</td>
              </tr>
              <tr>
                <td>Hackathons</td>
                <td>Bi-annually</td>
                <td>Various</td>
              </tr>
            </tbody>
          </table>
        </div>
        
        <div className="mt-8 p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
          <h3 className="text-green-800 dark:text-green-300">Join Our Community Today</h3>
          <p className="mt-2">
            Become part of the ICE-BLOCKPAD ecosystem and help us build the future of decentralized finance. For partnership inquiries, please contact us at <strong>support@blockpad.fun</strong>.
          </p>
        </div>
        
        {/* Navigation Buttons */}
        <div className="mt-12 flex">
          <Link href="/pioneer-nft" className="px-6 py-3 bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
            ← Previous: BPAD-PIONEER NFT collection
          </Link>
        </div>
      </div>
    </div>
  )
} 