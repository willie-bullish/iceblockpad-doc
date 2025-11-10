export default function Tokenomics() {
  return (
    <div className="pb-8">
      <h1 className="text-3xl sm:text-4xl font-bold mb-6">Tokenomics</h1>
      
      <div className="prose dark:prose-invert">
        <p className="text-lg sm:text-xl mb-6">
          The ICE-BLOCKPAD token ($BPAD) is the native token of ICE-BLOCKPAD.
        </p>

        <h2>Total Token Supply</h2>
        <p className="text-xl font-semibold mb-6">🔹 100,000,000</p>

        <h2>Token Allocation</h2>
        <div className="table-responsive mb-8">
          <table>
            <thead>
              <tr>
                <th>Category</th>
                <th>Allocation (%)</th>
                <th>Token Allocation</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Private + OGs & Pioneers</td>
                <td>10.00%</td>
                <td>10,000,000</td>
              </tr>
              <tr>
                <td>KOL</td>
                <td>5.00%</td>
                <td>5,000,000</td>
              </tr>
              <tr>
                <td>IDO / Public</td>
                <td>20.00%</td>
                <td>20,000,000</td>
              </tr>
              <tr>
                <td>Community</td>
                <td>20.00% (2% BPAD-PIONEER included)</td>
                <td>20,000,000</td>
              </tr>
              <tr>
                <td>Liquidity</td>
                <td>20.00%</td>
                <td>20,000,000</td>
              </tr>
              <tr>
                <td>Advisors</td>
                <td>5.00%</td>
                <td>5,000,000</td>
              </tr>
              <tr>
                <td>Team</td>
                <td>5.00%</td>
                <td>5,000,000</td>
              </tr>
              <tr>
                <td>Marketing</td>
                <td>5.00%</td>
                <td>5,000,000</td>
              </tr>
              <tr>
                <td>Treasury & Reserve</td>
                <td>10.00%</td>
                <td>10,000,000</td>
              </tr>
              <tr className="font-bold">
                <td>Total</td>
                <td>100.00%</td>
                <td>100,000,000</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2>Token Sale Price</h2>
        <div className="table-responsive mb-8">
          <table>
            <thead>
              <tr>
                <th>Round</th>
                <th>Price per Token</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Private + OGs & Pioneers</td>
                <td>$0.0270</td>
              </tr>
              <tr>
                <td>KOL</td>
                <td>$0.0300</td>
              </tr>
              <tr>
                <td>IDO / Public</td>
                <td>$0.0350</td>
              </tr>
            </tbody>
          </table>
        </div>

        <p className="text-xl font-semibold mb-6">🔹 Public Sale Price: $0.0350</p>

        <h2>Token Release Schedule</h2>
        <div className="table-responsive mb-8">
          <table>
            <thead>
              <tr>
                <th>Category</th>
                <th>TGE Unlock (%)</th>
                <th>Cliff (Months)</th>
                <th>Vesting (Months)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Private + OGs & Pioneers</td>
                <td>20.0%</td>
                <td>1</td>
                <td>5</td>
              </tr>
              <tr>
                <td>KOL</td>
                <td>25.0%</td>
                <td>1</td>
                <td>4</td>
              </tr>
              <tr>
                <td>IDO / Public</td>
                <td>30.0%</td>
                <td>0</td>
                <td>3</td>
              </tr>
              <tr>
                <td>Community</td>
                <td>10.0%</td>
                <td>1</td>
                <td>6</td>
              </tr>
              <tr>
                <td>Liquidity</td>
                <td>50.0%</td>
                <td>0</td>
                <td>4</td>
              </tr>
              <tr>
                <td>Advisors</td>
                <td>0.0%</td>
                <td>1</td>
                <td>8</td>
              </tr>
              <tr>
                <td>Team</td>
                <td>0.0%</td>
                <td>6</td>
                <td>12</td>
              </tr>
              <tr>
                <td>Marketing</td>
                <td>5.0%</td>
                <td>0</td>
                <td>12</td>
              </tr>
              <tr>
                <td>Treasury & Reserve</td>
                <td>0.0%</td>
                <td>2</td>
                <td>12</td>
              </tr>
            </tbody>
          </table>
        </div>

        <h2>Key Metrics (Currently for reference purpose only)</h2>
        <div className="table-responsive mb-8">
          <table>
            <thead>
              <tr>
                <th>Metric</th>
                <th>Value</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Fully Diluted Valuation (FDV)</td>
                <td>$3,500,000</td>
              </tr>
              <tr>
                <td>TGE IMC</td>
                <td>$771,750</td>
              </tr>
              <tr>
                <td>Total Token Supply</td>
                <td>100,000,000</td>
              </tr>
              <tr>
                <td>TGE Circulating Supply</td>
                <td>22,050,000</td>
              </tr>
              <tr>
                <td>TGE IMC (Ex. Liquidity)</td>
                <td>$439,250</td>
              </tr>
              <tr>
                <td>TGE Circulating Supply %</td>
                <td>22.05%</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Navigation Buttons */}
      <div className="mt-12 flex justify-between">
        <div className="border-2 border-gray-400 dark:border-gray-600 rounded-md p-2">
          <a href="/road-map" className="px-6 py-3 text-gray-800 dark:text-gray-200 font-semibold hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
            ← Previous: Road-map
          </a>
        </div>
        <a href="/pioneer-nft" className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-md shadow-md hover:bg-blue-700 transition-colors">
          Next: BPAD-PIONEER NFT collection →
        </a>
      </div>
    </div>
  )
} 