export default function NFTLaunchpad() {
  return (
    <div className="pb-8">
      <h1 className="text-3xl sm:text-4xl font-bold mb-6">NFT Launchpad</h1>
      
      <div className="prose dark:prose-invert">
        <p className="text-lg sm:text-xl mb-6">
          The ICE-BLOCKPAD NFT Launchpad provides creators, artists, and projects with a powerful platform to launch, 
          mint, and distribute unique digital assets on the blockchain.
        </p>

        <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg mb-8">
          <h3 className="text-blue-800 dark:text-blue-300">Key Benefits</h3>
          <ul className="mt-2">
            <li>Low-cost minting with minimal gas fees</li>
            <li>Customizable royalty structures for creators</li>
            <li>Advanced marketing tools and analytics</li>
            <li>Seamless integration with our DEX for instant liquidity</li>
          </ul>
        </div>

        <h2>Features for Creators</h2>
        <div className="table-responsive mb-8">
          <table>
            <thead>
              <tr>
                <th>Feature</th>
                <th>Description</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>No-Code Minting</td>
                <td>Create and deploy NFT collections without writing a single line of code</td>
              </tr>
              <tr>
                <td>Customizable Smart Contracts</td>
                <td>Set royalties, maximum supply, and special minting conditions</td>
              </tr>
              <tr>
                <td>Batch Uploading</td>
                <td>Upload and mint entire collections at once with metadata support</td>
              </tr>
              <tr>
                <td>Lazy Minting</td>
                <td>Create NFTs without paying gas fees until the moment of sale</td>
              </tr>
              <tr>
                <td>Whitelist Management</td>
                <td>Create private sales with customizable whitelist functionality</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2>Launch Types</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
            <h3 className="text-xl font-semibold mb-2">Public Launch</h3>
            <p>Open to all users with customizable minting parameters, pricing tiers, and time-based phases.</p>
            <ul className="mt-2">
              <li>First-come, first-served minting</li>
              <li>Scheduled reveal functionality</li>
              <li>Adjustable supply caps</li>
            </ul>
          </div>
          
          <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
            <h3 className="text-xl font-semibold mb-2">Private Launch</h3>
            <p>Exclusive launches with whitelist functionality, perfect for community rewards and early supporters.</p>
            <ul className="mt-2">
              <li>Whitelist management tools</li>
              <li>Time-limited private minting windows</li>
              <li>Guaranteed allocation for approved addresses</li>
            </ul>
          </div>
          
          <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
            <h3 className="text-xl font-semibold mb-2">Auction Launch</h3>
            <p>Dynamic pricing model where collectors bid on NFTs, with various auction formats available.</p>
            <ul className="mt-2">
              <li>English auctions (highest bidder wins)</li>
              <li>Dutch auctions (descending price)</li>
              <li>Sealed bid auctions for rare items</li>
            </ul>
          </div>
          
          <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
            <h3 className="text-xl font-semibold mb-2">Mystery Box Launch</h3>
            <p>Gamified NFT distribution where users purchase mystery boxes with randomized NFTs inside.</p>
            <ul className="mt-2">
              <li>Rarity tiers with transparent probabilities</li>
              <li>Reveal mechanics with animation support</li>
              <li>Bundle options for bulk purchases</li>
            </ul>
          </div>
        </div>

        <h2>Marketing & Distribution</h2>
        <p>
          Our platform provides comprehensive marketing tools to help creators maximize the reach and impact of their NFT launches:
        </p>
        <ul>
          <li><strong>Promotional Spotlight</strong> - Featured placement on our marketplace homepage</li>
          <li><strong>Social Integration</strong> - Automatic social media announcements and sharing tools</li>
          <li><strong>Analytics Dashboard</strong> - Track minting progress, secondary sales, and collector demographics</li>
          <li><strong>Email Campaigns</strong> - Notify interested collectors about upcoming drops and events</li>
          <li><strong>Affiliate Program</strong> - Incentivize promotion through customizable affiliate rewards</li>
        </ul>

        <h2>Technical Specifications</h2>
        <div className="table-responsive mb-8">
          <table>
            <thead>
              <tr>
                <th>Specification</th>
                <th>Details</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Supported Standards</td>
                <td>ERC-721, ERC-1155, BEP-721, BEP-1155</td>
              </tr>
              <tr>
                <td>File Support</td>
                <td>Images (PNG, JPG, GIF), Video, Audio, 3D Models</td>
              </tr>
              <tr>
                <td>Max File Size</td>
                <td>100MB per NFT</td>
              </tr>
              <tr>
                <td>Metadata Storage</td>
                <td>IPFS with optional Arweave permanent storage</td>
              </tr>
              <tr>
                <td>Smart Contract Security</td>
                <td>Will be audited by Vital Block</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2>Once we're live...</h2>
        <p>
          Launching your NFT collection on ICE-BLOCKPAD is simple:
        </p>
        <ol>
          <li>Connect your wallet and create a creator account</li>
          <li>Set up your collection details and upload your assets</li>
          <li>Configure your minting parameters and royalty structure</li>
          <li>Set up marketing materials and launch schedule</li>
          <li>Deploy your collection and start minting</li>
        </ol>
        
        <div className="mt-8 p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
          <h3 className="text-green-800 dark:text-green-300">Ready to Launch Your NFT Collection?</h3>
          <p className="mt-2">
            Contact our team at <strong>support@blockpad.fun</strong> or join our Discord community to get started.
          </p>
        </div>
      </div>

      {/* Navigation Buttons */}
      <div className="mt-12 flex justify-between">
        <div className="border-2 border-gray-400 dark:border-gray-600 rounded-md p-2">
          <a href="/unique-features" className="px-6 py-3 text-gray-800 dark:text-gray-200 font-semibold hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
            ← Previous: Features
          </a>
        </div>
        <a href="/token-launchpad" className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-md shadow-md hover:bg-blue-700 transition-colors">
          Next: Token Launchpad →
        </a>
      </div>
    </div>
  )
} 