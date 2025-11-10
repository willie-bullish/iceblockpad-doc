export default function TokenLaunchpad() {
  return (
    <div className="pb-8">
      <h1 className="text-3xl sm:text-4xl font-bold mb-6">Token Launchpad</h1>
      
      <div className="prose dark:prose-invert">
        <p className="text-lg sm:text-xl mb-6">
          The ICE-BLOCKPAD Token Launchpad provides a secure, transparent, and efficient platform for projects 
          to launch their tokens and raise capital while providing early access to promising projects for investors on ICE OPEN NETWORK.
        </p>

        <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg mb-8">
          <h3 className="text-blue-800 dark:text-blue-300">Platform Advantages</h3>
          <ul className="mt-2">
            <li>Fair and transparent token distribution</li>
            <li>KYC and project verification by Vital Block for enhanced security</li>
            <li>Tiered participation system for equitable access</li>
            <li>Immediate liquidity through DEX integration</li>
          </ul>
        </div>

        <h2>Launch Models</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
            <h3 className="text-xl font-semibold mb-2">Presale</h3>
            <p>Traditional token sale model with a fixed price per token and allocation limits.</p>
            <ul className="mt-2">
              <li>Set price and hard cap</li>
              <li>First-come, first-served or pro-rata distribution</li>
              <li>Customizable vesting schedules</li>
            </ul>
          </div>
          
          <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
            <h3 className="text-xl font-semibold mb-2">Fair Launch</h3>
            <p>Community-focused launch with equal opportunity for all participants.</p>
            <ul className="mt-2">
              <li>No private sales or pre-allocations</li>
              <li>Anti-whale mechanisms</li>
              <li>Transparent distribution algorithm</li>
            </ul>
          </div>
          
          <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
            <h3 className="text-xl font-semibold mb-2">Dutch Auction</h3>
            <p>Price discovery mechanism starting high and decreasing until all tokens are sold.</p>
            <ul className="mt-2">
              <li>Market-determined fair price</li>
              <li>Reduced FOMO and gas wars</li>
              <li>Customizable price decay parameters</li>
            </ul>
          </div>
          
          <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
            <h3 className="text-xl font-semibold mb-2">Batch Auction</h3>
            <p>All participants pay the same clearing price determined at the end of the auction.</p>
            <ul className="mt-2">
              <li>Fair price discovery</li>
              <li>Protection against front-running</li>
              <li>Configurable minimum and maximum prices</li>
            </ul>
          </div>
        </div>

        <h2>For Projects</h2>
        <p>
          ICE-BLOCKPAD offers comprehensive support for token issuers throughout the entire launch process:
        </p>

        <div className="table-responsive mb-8">
          <table>
            <thead>
              <tr>
                <th>Service</th>
                <th>Description</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Token Creation</td>
                <td>Customizable token contracts with advanced features like auto-liquidity, buyback, and anti-bot protection</td>
              </tr>
              <tr>
                <td>Smart Contract Audit</td>
                <td>Security audits through our partner VITAL BLOCK, a top blockchain security firms</td>
              </tr>
              <tr>
                <td>KYC & Verification</td>
                <td>Team verification and KYC services to build investor trust</td>
              </tr>
              <tr>
                <td>Marketing Support</td>
                <td>Exposure to our community and marketing assistance through our partner network</td>
              </tr>
              <tr>
                <td>Liquidity Management</td>
                <td>Automated liquidity provision and management tools post-launch</td>
              </tr>
              <tr>
                <td>Vesting Solutions</td>
                <td>Customizable token vesting schedules with transparent on-chain verification</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2>For Investors</h2>
        <p>
          Participate in token sales with confidence through our investor protection features:
        </p>
        <ul>
          <li><strong>Project Vetting</strong> - All projects undergo thorough due diligence before listing</li>
          <li><strong>Tiered Participation</strong> - $BPAD staking-based tier system for fair allocation</li>
          <li><strong>Anti-Rug Protection</strong> - Locked liquidity and vested team tokens</li>
          <li><strong>Transparent Metrics</strong> - Clear display of tokenomics, vesting, and distribution</li>
          <li><strong>Portfolio Tracking</strong> - Monitor your investments and vesting schedules</li>
        </ul>

        <h2>Participation Tiers</h2>
        <div className="table-responsive mb-8">
          <table>
            <thead>
              <tr>
                <th>Tier (Currently for reference purpose only)</th>
                <th>$BPAD Staking Requirement</th>
                <th>Benefits (Currently for reference purpose only)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Bronze</td>
                <td>1,000 $BPAD</td>
                <td>Basic allocation, 24h access after public round</td>
              </tr>
              <tr>
                <td>Silver</td>
                <td>5,000 $BPAD</td>
                <td>2x allocation, 12h early access before public</td>
              </tr>
              <tr>
                <td>Gold</td>
                <td>20,000 $BPAD</td>
                <td>5x allocation, 24h early access, reduced fees</td>
              </tr>
              <tr>
                <td>Platinum</td>
                <td>50,000 $BPAD</td>
                <td>10x allocation, 48h early access, zero fees, exclusive pools</td>
              </tr>
              <tr>
                <td>Diamond</td>
                <td>100,000 $BPAD</td>
                <td>Guaranteed allocation, 72h early access, zero fees, private sale access</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2>Launch Process</h2>
        <div className="relative border-l-4 border-blue-500 dark:border-blue-700 pl-4 sm:pl-8 pb-10 ml-4 sm:ml-6 mb-8">
          <div className="absolute -left-5 sm:-left-6 top-0 bg-blue-500 dark:bg-blue-700 rounded-full w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center text-white font-bold text-sm sm:text-base">
            1
          </div>
          <h3 className="text-xl font-bold mt-0">Application & Review</h3>
          <p>Projects submit application with tokenomics, team info, and roadmap for review by the ICE-BLOCKPAD team.</p>
        </div>

        <div className="relative border-l-4 border-blue-500 dark:border-blue-700 pl-4 sm:pl-8 pb-10 ml-4 sm:ml-6 mb-8">
          <div className="absolute -left-5 sm:-left-6 top-0 bg-blue-500 dark:bg-blue-700 rounded-full w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center text-white font-bold text-sm sm:text-base">
            2
          </div>
          <h3 className="text-xl font-bold mt-0">KYC & Smart Contract Audit</h3>
          <p>Team verification and comprehensive smart contract security audit by VITAL BLOCK.</p>
        </div>

        <div className="relative border-l-4 border-blue-500 dark:border-blue-700 pl-4 sm:pl-8 pb-10 ml-4 sm:ml-6 mb-8">
          <div className="absolute -left-5 sm:-left-6 top-0 bg-blue-500 dark:bg-blue-700 rounded-full w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center text-white font-bold text-sm sm:text-base">
            3
          </div>
          <h3 className="text-xl font-bold mt-0">Launch Configuration</h3>
          <p>Setting up sale parameters, vesting schedules, and liquidity provisions.</p>
        </div>

        <div className="relative border-l-4 border-blue-500 dark:border-blue-700 pl-4 sm:pl-8 pb-10 ml-4 sm:ml-6 mb-8">
          <div className="absolute -left-5 sm:-left-6 top-0 bg-blue-500 dark:bg-blue-700 rounded-full w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center text-white font-bold text-sm sm:text-base">
            4
          </div>
          <h3 className="text-xl font-bold mt-0">Marketing & Community Building</h3>
          <p>Promotion to our community and marketing support through various channels.</p>
        </div>

        <div className="relative border-l-4 border-blue-500 dark:border-blue-700 pl-4 sm:pl-8 pb-10 ml-4 sm:ml-6 mb-8">
          <div className="absolute -left-5 sm:-left-6 top-0 bg-blue-500 dark:bg-blue-700 rounded-full w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center text-white font-bold text-sm sm:text-base">
            5
          </div>
          <h3 className="text-xl font-bold mt-0">Token Sale</h3>
          <p>Tiered sale execution with real-time analytics and support.</p>
        </div>

        <div className="relative border-l-4 border-blue-500 dark:border-blue-700 pl-4 sm:pl-8 pb-10 ml-4 sm:ml-6">
          <div className="absolute -left-5 sm:-left-6 top-0 bg-blue-500 dark:bg-blue-700 rounded-full w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center text-white font-bold text-sm sm:text-base">
            6
          </div>
          <h3 className="text-xl font-bold mt-0">Post-Launch Support</h3>
          <p>Liquidity management, vesting distribution, and ongoing advisory support.</p>
        </div>
        
        <div className="mt-8 p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
          <h3 className="text-green-800 dark:text-green-300">Launch Your Token with ICE-BLOCKPAD</h3>
          <p className="mt-2">
            Ready to launch your token? Contact our team at <strong>support@blockpad.fun</strong> to start the application process.
          </p>
        </div>
      </div>

      {/* Navigation Buttons */}
      <div className="mt-12 flex justify-between">
        <div className="border-2 border-gray-400 dark:border-gray-600 rounded-md p-2">
          <a href="/nft-launchpad" className="px-6 py-3 text-gray-800 dark:text-gray-200 font-semibold hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
            ← Previous: NFT Launchpad
          </a>
        </div>
        <a href="/dex" className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-md shadow-md hover:bg-blue-700 transition-colors">
          Next: Decentralized Exchange →
        </a>
      </div>
    </div>
  )
} 