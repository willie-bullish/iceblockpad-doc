export default function DEX() {
  return (
    <div className="pb-8">
      <h1 className="text-3xl sm:text-4xl font-bold mb-6">Decentralized Exchange (DEX)</h1>
      
      <div className="prose dark:prose-invert">
        <p className="text-lg sm:text-xl mb-6">
          The ICE-BLOCKPAD Decentralized Exchange (DEX) provides a secure, efficient, and user-friendly platform 
          for trading cryptocurrencies without intermediaries, offering advanced features while maintaining 
          the core principles of decentralization.
        </p>

        <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg mb-8">
          <h3 className="text-blue-800 dark:text-blue-300">Key Advantages</h3>
          <ul className="mt-2">
            <li>Non-custodial trading (you maintain control of your assets)</li>
            <li>Multi-chain support with cross-chain swaps</li>
            <li>Deep liquidity through innovative pool mechanisms</li>
            <li>Low trading fees with $BPAD holder discounts</li>
            <li>Advanced trading features with intuitive interface</li>
          </ul>
        </div>

        <h2>Core Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
            <h3 className="text-xl font-semibold mb-2">Swap</h3>
            <p>Instantly exchange tokens across multiple blockchains with optimized routing for best rates.</p>
            <ul className="mt-2">
              <li>Smart order routing</li>
              <li>Price impact protection</li>
              <li>Slippage tolerance settings</li>
            </ul>
          </div>
          
          <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
            <h3 className="text-xl font-semibold mb-2">Liquidity Pools</h3>
            <p>Provide liquidity to earn trading fees and farming rewards with flexible options.</p>
            <ul className="mt-2">
              <li>Single-sided liquidity</li>
              <li>Concentrated liquidity positions</li>
              <li>Auto-compounding rewards</li>
            </ul>
          </div>
          
          <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
            <h3 className="text-xl font-semibold mb-2">Yield Farming</h3>
            <p>Stake LP tokens to earn additional $BPAD rewards and partner tokens.</p>
            <ul className="mt-2">
              <li>Boosted yields for $BPAD stakers</li>
              <li>Flexible and locked staking options</li>
              <li>Multi-token reward system</li>
            </ul>
          </div>
          
          <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
            <h3 className="text-xl font-semibold mb-2">Limit Orders</h3>
            <p>Set target prices for trades that execute automatically when conditions are met.</p>
            <ul className="mt-2">
              <li>Gasless limit orders</li>
              <li>Partial fill support</li>
              <li>Advanced order types</li>
            </ul>
          </div>
          
          <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
            <h3 className="text-xl font-semibold mb-2">Cross-Chain Bridge</h3>
            <p>Seamlessly move assets between supported blockchains with minimal fees.</p>
            <ul className="mt-2">
              <li>Fast confirmation times</li>
              <li>Secure multi-signature validation</li>
              <li>Bridging fee rebates in $BPAD</li>
            </ul>
          </div>
          
          <div className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg">
            <h3 className="text-xl font-semibold mb-2">Analytics</h3>
            <p>Comprehensive data and insights for informed trading decisions.</p>
            <ul className="mt-2">
              <li>Real-time price charts</li>
              <li>Liquidity depth visualization</li>
              <li>Trading volume analytics</li>
            </ul>
          </div>
        </div>

        <h2>Supported Networks</h2>
        <div className="table-responsive mb-8">
          <table>
            <thead>
              <tr>
                <th>Blockchain</th>
                <th>Features</th>
                <th>Trading Pairs</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>ICE OPEN NETWORK</td>
                <td>Full feature set</td>
                <td>All qualified pairs</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2>Fee Structure</h2>
        <div className="table-responsive mb-8">
          <table>
            <thead>
              <tr>
                <th>Action</th>
                <th>Standard Fee</th>
                <th>$BPAD Holder Discount</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Swap (Stable Pairs)</td>
                <td>0.05%</td>
                <td>Up to 50% off</td>
              </tr>
              <tr>
                <td>Swap (Standard Pairs)</td>
                <td>0.30%</td>
                <td>Up to 50% off</td>
              </tr>
              <tr>
                <td>Swap (Exotic Pairs)</td>
                <td>1.00%</td>
                <td>Up to 50% off</td>
              </tr>
              <tr>
                <td>Liquidity Addition</td>
                <td>0%</td>
                <td>0%</td>
              </tr>
              <tr>
                <td>Liquidity Removal</td>
                <td>0%</td>
                <td>0%</td>
              </tr>
              <tr>
                <td>Limit Orders</td>
                <td>0.20%</td>
                <td>Up to 100% off</td>
              </tr>
              <tr>
                <td>Cross-Chain Bridge</td>
                <td>0.10%</td>
                <td>Up to 100% off</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg mb-8">
          <h3 className="text-yellow-800 dark:text-yellow-300">Fee Distribution</h3>
          <p className="mt-2">
            Of all trading fees collected:
          </p>
          <ul>
            <li>60% goes to Liquidity Providers</li>
            <li>20% is used for $BPAD buyback and burn</li>
            <li>10% goes to the development fund</li>
            <li>10% is allocated to the safety fund</li>
          </ul>
        </div>

        <h2>Liquidity Provider Incentives</h2>
        <p>
          Providing liquidity on ICE-BLOCKPAD DEX offers multiple revenue streams:
        </p>
        <ul>
          <li><strong>Trading Fees</strong> - Earn a share of the 0.05-1.00% trading fees based on your pool share</li>
          <li><strong>$BPAD Farming Rewards</strong> - Stake LP tokens to earn additional $BPAD tokens</li>
          <li><strong>Partner Token Rewards</strong> - Earn tokens from projects that sponsor liquidity mining programs</li>
          <li><strong>Referral Bonuses</strong> - Earn additional rewards by referring new liquidity providers</li>
        </ul>

        <h2>Advanced Trading Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
            <h3 className="text-lg font-semibold">Dollar-Cost Averaging</h3>
            <p className="mt-2">Set up automated recurring purchases to build positions over time without timing the market.</p>
          </div>
          
          <div className="p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
            <h3 className="text-lg font-semibold">Stop-Loss Orders</h3>
            <p className="mt-2">Protect your positions with automated sell orders that trigger when prices fall below specified levels.</p>
          </div>
          
          <div className="p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
            <h3 className="text-lg font-semibold">Trading Bots Integration</h3>
            <p className="mt-2">API access for algorithmic trading strategies and custom trading bots.</p>
          </div>
          
          <div className="p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
            <h3 className="text-lg font-semibold">Portfolio Management</h3>
            <p className="mt-2">Track your assets, trading history, and performance metrics in one dashboard.</p>
          </div>
        </div>

        <h2>Security Measures</h2>
        <p>
          We prioritize the security of our users' assets and the integrity of our platform:
        </p>
        <ul>
          <li><strong>Audited Smart Contracts</strong> - All contracts audited by VITAL BLOCK, a top blockchain security firms</li>
          <li><strong>Formal Verification</strong> - Mathematical proof of contract correctness</li>
          <li><strong>Bug Bounty Program</strong> - Rewards for responsible disclosure of vulnerabilities</li>
          <li><strong>Time-Locks</strong> - Mandatory delay periods for protocol parameter changes</li>
          <li><strong>Multi-Signature Controls</strong> - Distributed authority for critical functions</li>
          <li><strong>Insurance Fund</strong> - Protection against unexpected exploits or failures</li>
        </ul>
        
        <div className="mt-8 p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
         
          <p className="mt-2">
          For any questions, contact our support team at <strong>support@blockpad.fun</strong>.
          </p>
        </div>
      </div>

      {/* Navigation Buttons */}
      <div className="mt-12 flex justify-between">
        <div className="border-2 border-gray-400 dark:border-gray-600 rounded-md p-2">
          <a href="/token-launchpad" className="px-6 py-3 text-gray-800 dark:text-gray-200 font-semibold hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
            ← Previous: Token Launchpad
          </a>
        </div>
        <a href="/road-map" className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-md shadow-md hover:bg-blue-700 transition-colors">
          Next: Road-map →
        </a>
      </div>
    </div>
  )
} 