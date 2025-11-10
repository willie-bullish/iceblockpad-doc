import Link from 'next/link'

export default function Installation() {
  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-4xl font-bold mb-6">Our Mission</h1>
      
      <div className="prose dark:prose-invert max-w-none">
        <p className="text-xl mb-8">
        🧊 ICE-BLOCKPAD is a fully decentralized launchpad platform designed to empower projects and communities through transparent token launches and ensures equal opportunities for all participants. 
        </p>

        <p>
        With a strong focus on decentralization, security, and governance, ICE-BLOCKPAD integrates DeFi utilities like staking, swapping, liquidity provision, and DAO-driven decision-making. 
        The platform fosters sustainable growth by enabling seamless cross-chain launches, incentivizing community participation, and ensuring fair market adoption. 
        </p>

        <p>
        Through its permissionless and user-friendly approach, ICE-BLOCKPAD aims to redefines decentralized finance, making fair launches accessible, secure, and community-driven.
        </p>

            <h1 className="text-4xl font-bold mb-6">Our Vision</h1>
        <p>🧊 ICE-BLOCKPAD envisions becoming the leading decentralized fair-launch platform, setting the gold standard for trust, security, and transparency in token and NFT launches. 
           </p>
 
        <p>
        By empowering a fully community-driven ecosystem, it ensures fair participation and governance, removing barriers to entry for all Web3 users. 
        ICE-BLOCKPAD is committed to driving mainstream adoption, bridging traditional and crypto investments, and continuously evolving with cutting-edge blockchain advancements. 
        </p>

        <p>
        Through strategic global partnerships, seamless cross-chain integrations, and a focus on long-term sustainability, 
        ICE-BLOCKPAD pioneers the future of decentralized finance, making fair launches accessible, scalable, and investor-friendly.
        </p>
      </div>
      
      {/* Navigation Buttons - Outside the prose container */}
      <div className="mt-12 flex justify-between">
        <div className="border-2 border-gray-400 dark:border-gray-600 rounded-md p-2">
          <a href="/" className="px-6 py-3 text-gray-800 dark:text-gray-200 font-semibold hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
            ← Previous: Introduction
          </a>
        </div>
        <a href="/white-paper" className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-md shadow-md hover:bg-blue-700 transition-colors">
          Next: White-paper →
        </a>
      </div>
    </div>
  )
} 