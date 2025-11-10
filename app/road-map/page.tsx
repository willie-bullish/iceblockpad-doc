export default function Roadmap() {
  return (
    <div className="pb-8">
      <h1 className="text-3xl sm:text-4xl font-bold mb-6">Roadmap</h1>
      
      <div className="prose dark:prose-invert">
        <p className="text-lg sm:text-xl mb-6">
          The ICE-BLOCKPAD NETWORK development roadmap outlines our strategic vision and milestones
          for building a robust, scalable, and feature-rich blockchain ecosystem.
        </p>

        {/* Phase 1 */}
        <div className="relative border-l-4 border-green-500 dark:border-green-700 pl-4 sm:pl-8 pb-10 ml-4 sm:ml-6">
          <h2 className="text-xl sm:text-2xl font-bold mt-0">Phase 1: Foundation (Q3-Q4 2024)</h2>
          <p className="text-green-700 dark:text-green-400 font-semibold">COMPLETED</p>
          <ul>
            <li>Core protocol design and architecture development</li>
            <li>Consensus mechanism implementation (Hybrid PoS)</li>
            <li>Basic smart contract functionality</li>
            <li>Internal testnet launch</li>
            <li>Whitepaper and technical documentation</li>
            <li>Formation of core team and advisors</li>
          </ul>
        </div>

        {/* Phase 2 */}
        <div className="relative border-l-4 border-green-500 dark:border-green-700 pl-4 sm:pl-8 pb-10 ml-4 sm:ml-6">
          <h2 className="text-xl sm:text-2xl font-bold mt-0">Phase 2: Network Launch (Q1 2025)</h2>
          <p className="text-green-700 dark:text-green-400 font-semibold">ONGOING</p>
          <ul>
            <li>Public Incentivized testnet launch</li>
            <li>Block explorer and network monitoring tools</li>
            <li>Community building and developer outreach</li>
            <li>Security audit (second round)</li>
            <li>Mainnet preparation and infrastructure scaling</li>
          </ul>
        </div>

        {/* Phase 3 */}
        <div className="relative border-l-4 border-blue-500 dark:border-blue-700 pl-4 sm:pl-8 pb-10 ml-4 sm:ml-6">
          <h2 className="text-xl sm:text-2xl font-bold mt-0">Phase 3: Ecosystem Growth (Q2-Q3 2025)</h2>
          <p className="text-blue-700 dark:text-blue-400 font-semibold">UPCOMING</p>
          <ul>
            <li>Mainnet launch with genesis validators</li>
            <li>$BPAD token generation event (TGE)</li>
            <li>Initial DEX offerings and exchange listings</li>
            <li>Governance system implementation</li>
            <li>Cross-chain bridge development (BSC to ION)</li>
            <li>First ecosystem dApps deployment</li>
          </ul>
          
          <div className="mt-4 p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
            <h4 className="text-yellow-800 dark:text-yellow-300 mt-0">Current Focus (Q3-Q4 2025)</h4>
            <ul className="mt-2">
              <li>Optimizing transaction throughput and finality</li>
              <li>Launching cross-chain bridges to other major networks</li>
              <li>Onboarding strategic ecosystem partners</li>
            </ul>
          </div>
        </div>

        {/* Phase 4 */}
        <div className="relative border-l-4 border-gray-300 dark:border-gray-700 pl-4 sm:pl-8 pb-10 ml-4 sm:ml-6">
          <h2 className="text-xl sm:text-2xl font-bold mt-0">Phase 4: Scaling Solutions (Q4 2025)</h2>
          <p className="text-gray-600 dark:text-gray-400 font-semibold">UPCOMING</p>
          <ul>
            <li>Sharding architecture development</li>
            <li>Enhanced privacy options</li>
            <li>Interoperability protocol expansion</li>
            <li>Enterprise-focused solutions</li>
            <li>Developer conference and hackathon</li>
          </ul>
        </div>

        {/* Phase 5 */}
        <div className="relative border-l-4 border-gray-300 dark:border-gray-700 pl-4 sm:pl-8 pb-10 ml-4 sm:ml-6">
          <h2 className="text-xl sm:text-2xl font-bold mt-0">Phase 5: Advanced Features (Q1-Q2 2025)</h2>
          <p className="text-gray-600 dark:text-gray-400 font-semibold">UPCOMING</p>
          <ul>
            <li>Ecosystem fund expansion</li>
            <li>Decentralized autonomous organization (DAO) transition</li>
            <li>AI-powered smart contract optimization</li>
            <li>Advanced governance mechanisms</li>
            <li>Decentralized identity solutions</li>
            <li>Enterprise adoption program</li>
          </ul>
        </div>


        {/* Long-term Vision */}
        <div className="relative border-l-4 border-purple-500 dark:border-purple-700 pl-4 sm:pl-8 pb-10 ml-4 sm:ml-6">
          <div className="absolute -left-5 sm:-left-6 top-0 bg-purple-500 dark:bg-purple-700 rounded-full w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center text-white font-bold text-sm sm:text-base">
            ∞
          </div>
          <h2 className="text-xl sm:text-2xl font-bold mt-0">Long-term Vision (2026 and Beyond)</h2>
          <p className="text-purple-700 dark:text-purple-400 font-semibold">VISIONARY GOALS</p>
          <ul>
            <li>Supporting millions of daily active users</li>
            <li>Powering enterprise-grade applications across industries</li>
            <li>Establishing ICE-BLOCKPAD as the standard for next-generation blockchain technology</li>
          </ul>
        </div>

        <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg mt-8">
          <h3 className="text-blue-800 dark:text-blue-300">Community Involvement</h3>
          <p>
            Our roadmap is designed to be flexible and responsive to community feedback. We encourage
            active participation through governance proposals, development contributions, and community
            discussions. Together, we can build the future of decentralized technology.
          </p>
        </div>

        <div className="mt-8 p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
          <h3 className="text-yellow-800 dark:text-yellow-300">Disclaimer</h3>
          <p className="text-yellow-700 dark:text-yellow-400">
            This roadmap represents our current development plans and is subject to change based on
            technological advancements, market conditions, regulatory developments, and community feedback.
            We are committed to transparency and will provide regular updates on our progress.
          </p>
        </div>
      </div>

      {/* Navigation Buttons */}
      <div className="mt-12 flex justify-between">
        <div className="border-2 border-gray-400 dark:border-gray-600 rounded-md p-2">
          <a href="/dex" className="px-6 py-3 text-gray-800 dark:text-gray-200 font-semibold hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
            ← Previous: Decentralized Exchange
          </a>
        </div>
        <a href="/tokenomics" className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-md shadow-md hover:bg-blue-700 transition-colors">
          Next: Tokenomics →
        </a>
      </div>
    </div>
  )
} 