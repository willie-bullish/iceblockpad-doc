import React from 'react'
import Image from 'next/image'

export const metadata = {
  title: 'BPAD-PIONEER NFT Collection',
  description: 'Exclusive NFT collection offering premium benefits in the ICE-BLOCKPAD ecosystem',
}

export default function PioneerNFT() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">BPAD-PIONEER NFT COLLECTION</h1>
          <p className="text-xl text-gray-600 dark:text-gray-300">The Ultimate ICE-BLOCKPAD Membership Pass</p>
        </div>

        {/* Hero Section */}
        <div className="relative w-full h-64 md:h-96 mb-12 rounded-xl overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 flex items-center justify-center">
            <div className="text-white text-center px-4">
              <h2 className="text-3xl md:text-4xl font-bold mb-2">10,000 Unique Digital Collectibles</h2>
              <p className="text-lg md:text-xl">Unlocking Premium Benefits in the ICE-BLOCKPAD Ecosystem</p>
            </div>
          </div>
        </div>

        {/* Introduction */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-6">What is BPAD-PIONEER?</h2>
          <div className="prose max-w-none dark:prose-invert">
            <p>
              BPAD-PIONEER is an exclusive collection of 10,000 unique NFTs that serve as premium membership passes to the ICE-BLOCKPAD ecosystem. Each NFT grants holders unprecedented access to platform benefits, financial incentives, and governance rights that are unavailable to regular users.
            </p>
            <p>
              Beyond their utility, BPAD-PIONEER NFTs feature distinctive artwork representing the pioneering spirit of early blockchain adopters. Each NFT is algorithmically generated with varying traits and rarity levels, making every piece a unique digital collectible with both aesthetic and functional value.
            </p>
            <p>
              As the flagship NFT collection of ICE-BLOCKPAD, BPAD-PIONEER holders are recognized as founding members of our ecosystem and receive lifetime benefits that grow with the platform.
            </p>
          </div>
        </section>

        {/* Key Benefits */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-6">Premium Benefits</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Benefit 1 */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden">
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-3">🧊 Zero Trading Fees</h3>
                <p className="text-gray-600 dark:text-gray-300">
                  BPAD-PIONEER holders enjoy 0% trading fees on all transactions within the ICE-BLOCKPAD DEX, providing significant savings for active traders and long-term investors alike.
                </p>
              </div>
            </div>

            {/* Benefit 2 */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden">
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-3">💰 Token Airdrops</h3>
                <p className="text-gray-600 dark:text-gray-300">
                  Collectively, BPAD-PIONEER holders receive 2% of the total BPAD token supply through scheduled airdrops, creating a continuous stream of passive income.
                </p>
              </div>
            </div>

            {/* Benefit 3 */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden">
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-3">💰 NFT Staking</h3>
                <p className="text-gray-600 dark:text-gray-300">
                  Stake your BPAD-PIONEER NFT to earn additional BPAD tokens with enhanced APY compared to regular token staking, creating a unique yield-generating asset.
                </p>
              </div>
            </div>

            {/* Benefit 4 */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden">
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-3">👑 DAO Governance</h3>
                <p className="text-gray-600 dark:text-gray-300">
                  Each BPAD-PIONEER NFT grants enhanced voting power in the ICE-BLOCKPAD DAO, allowing holders to influence platform development, fee structures, and project approvals.
                </p>
              </div>
            </div>

            {/* Benefit 5 */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden">
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-3">🔝 Priority Access</h3>
                <p className="text-gray-600 dark:text-gray-300">
                  Get early access to all token and NFT launches on ICE-BLOCKPAD before the general public, ensuring you never miss high-potential investment opportunities.
                </p>
              </div>
            </div>

            {/* Benefit 6 */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden">
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-3">💰 Project Airdrops</h3>
                <p className="text-gray-600 dark:text-gray-300">
                  Receive exclusive airdrops from new projects launching on ICE-BLOCKPAD, creating additional value streams simply by holding your BPAD-PIONEER NFT.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Rarity Tiers */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-6">Rarity Tiers & Benefits (For reference purposes only)</h2>
          
          <div className="table-responsive mb-8">
            <table>
              <thead>
                <tr>
                  <th style={{textAlign: 'left'}}>Tier</th>
                  <th style={{textAlign: 'left'}}>Rarity</th>
                  <th style={{textAlign: 'left'}}>Fee Discount</th>
                  <th style={{textAlign: 'left'}}>Staking Multiplier</th>
                  <th style={{textAlign: 'left'}}>Governance Power</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Common</td>
                  <td>70%</td>
                  <td>50%</td>
                  <td>1x</td>
                  <td>100 votes</td>
                </tr>
                <tr>
                  <td>Rare</td>
                  <td>20%</td>
                  <td>75%</td>
                  <td>1.5x</td>
                  <td>200 votes</td>
                </tr>
                <tr>
                  <td>Epic</td>
                  <td>7%</td>
                  <td>90%</td>
                  <td>2x</td>
                  <td>300 votes</td>
                </tr>
                <tr>
                  <td>Legendary</td>
                  <td>2.5%</td>
                  <td>100%</td>
                  <td>3x</td>
                  <td>500 votes</td>
                </tr>
                <tr>
                  <td>Mythic</td>
                  <td>0.5%</td>
                  <td>100%</td>
                  <td>4x</td>
                  <td>1000 votes</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Additional Unique Features */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-6">Unique Features</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-2xl font-semibold mb-4">Evolution Mechanics</h3>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                BPAD-PIONEER NFTs can evolve over time based on holder activity within the ICE-BLOCKPAD ecosystem. Active participation in launches, trading, and governance unlocks visual upgrades and enhanced benefits.
              </p>
            </div>
            
            <div>
              <h3 className="text-2xl font-semibold mb-4">Composability</h3>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                Holders can combine multiple BPAD-PIONEER NFTs to create new, more powerful NFTs with amplified benefits, encouraging collection and strategic management.
              </p>
            </div>
            
            <div>
              <h3 className="text-2xl font-semibold mb-4">Metaverse Integration</h3>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                BPAD-PIONEER NFTs will be compatible with major metaverse platforms, allowing holders to display their NFTs as avatars and access exclusive virtual spaces for networking and events.
              </p>
            </div>
            
            <div>
              <h3 className="text-2xl font-semibold mb-4">Real-World Perks</h3>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                Legendary tier holders receive invitations to exclusive ICE-BLOCKPAD events, conferences, and networking opportunities with project founders and industry leaders.
              </p>
            </div>
          </div>
        </section>

        {/* How to Get */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-6">How to Acquire</h2>
          
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md overflow-hidden">
            <div className="p-6">
              <div className="prose max-w-none dark:prose-invert">
                <p>
                  BPAD-PIONEER NFTs will be available through a fair and transparent mint process:
                </p>
                
                <ol className="list-decimal pl-5 mt-4 space-y-2">
                  <li>
                    <strong>Whitelist Phase:</strong> Early supporters and community members can join the whitelist for guaranteed allocation.
                  </li>
                  <li>
                    <strong>Public Mint:</strong> Remaining NFTs will be available for public minting on a first-come, first-served basis.
                  </li>
                  <li>
                    <strong>Secondary Market:</strong> After the initial mint, BPAD-PIONEER NFTs will be tradable on the ICE-BLOCKPAD marketplace and other major NFT marketplaces.
                  </li>
                </ol>
                
                <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/30 rounded-lg">
                  <h4 className="text-lg font-semibold text-blue-700 dark:text-blue-300">Mint Details</h4>
                  <ul className="mt-2 space-y-1">
                    <li><strong>Total Supply:</strong> 10,000 NFTs</li>
                    <li><strong>Mint Price:</strong> TBA</li>
                    <li><strong>Mint Date:</strong> TBA</li>
                    <li><strong>Blockchain:</strong> ICE OPEN NETWORK</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Community & Roadmap */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold mb-6">Community & Future Development</h2>
          
          <div className="prose max-w-none dark:prose-invert">
            <p>
              The BPAD-PIONEER collection is more than just an NFT – it's membership in an exclusive community of blockchain pioneers and innovators.
            </p>
            
            <h3 className="text-2xl font-semibold mt-6 mb-3">Community Benefits</h3>
            <ul className="list-disc pl-6 mb-4">
              <li>Access to private Discord channels for networking with fellow holders</li>
              <li>Direct communication with the ICE-BLOCKPAD development team</li>
              <li>Educational workshops and investment insights</li>
              <li>Collaborative decision-making on collection evolution</li>
            </ul>
            
            <h3 className="text-2xl font-semibold mt-6 mb-3">Future Development</h3>
            <ul className="list-disc pl-6 mb-4">
              <li> Launch of BPAD-PIONEER staking platform</li>
              <li> Introduction of evolution mechanics</li>
              <li> Metaverse integration and virtual events</li>
              <li> Enhanced DAO governance tools for NFT holders</li>
              <li> Expansion of utility across the broader blockchain ecosystem</li>
            </ul>
          </div>
        </section>

        {/* CTA */}
        <section className="text-center">
          <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl p-8 shadow-lg">
            <h2 className="text-3xl font-bold text-white mb-4">Become a BPAD-PIONEER</h2>
            <p className="text-white text-lg mb-6">
              Secure your position as a founding member of the ICE-BLOCKPAD ecosystem and unlock exclusive benefits that grow with the platform.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a 
            href="https://discord.gg/FfHptYWHtp" 
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-10 py-4 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 transition-colors text-center text-xl border-2 border-white"
            >
            Get Whitelisted
            </a>
            </div>
          </div>
        </section>

        {/* Navigation Buttons */}
        <div className="mt-12 flex justify-between">
          <div className="border-2 border-gray-400 dark:border-gray-600 rounded-md p-2">
            <a href="/tokenomics" className="px-6 py-3 text-gray-800 dark:text-gray-200 font-semibold hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
              ← Previous: Tokenomics
            </a>
          </div>
          <a href="/community" className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-md shadow-md hover:bg-blue-700 transition-colors">
            Next: Community →
          </a>
        </div>
      </div>
    </div>
  )
} 