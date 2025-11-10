import React from 'react'

export const metadata = {
  title: 'ICE-BLOCKPAD White Paper',
  description: 'Comprehensive overview of ICE-BLOCKPAD technology, tokenomics, and ecosystem',
}

export default function WhitePaper() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="prose max-w-none">
        <h1 className="text-4xl font-bold mb-8">ICE-BLOCKPAD WHITEPAPER</h1>
        
        <section className="mb-12">
          <h2 className="text-3xl font-semibold mb-4">Abstract</h2>
          <p>
            ICE-BLOCKPAD is a fully decentralized launchpad platform on ICE OPEN NETWORK built to empower projects and investors by ensuring equitable token and NFT distributions. Unlike traditional launchpads, ICE-BLOCKPAD eliminates private sales, centralization risks, and unfair market manipulation. With a focus on transparency, security, and community governance, the platform integrates decentralized exchange functionalities, staking mechanisms, liquidity management, and a robust anti-bot framework to provide a trustless and seamless DeFi experience.
          </p>
          <p>
            This whitepaper outlines the core principles, architecture, governance model, security measures, and roadmap for ICE-BLOCKPAD's evolution as a premier decentralized launch platform.
          </p>
        </section>

        <hr className="my-8" />

        <section className="mb-12">
          <h2 className="text-3xl font-semibold mb-4">1. Introduction</h2>
          
          <h3 className="text-2xl font-semibold mt-6 mb-3">Mission Statement</h3>
          <p>
            ICE-BLOCKPAD is designed to create a level playing field for token launches by ensuring transparency, fair access, and decentralized governance. By integrating smart contract-driven security measures, multi-chain compatibility, and community-driven governance, ICE-BLOCKPAD is reshaping the DeFi launchpad landscape.
          </p>
          
          <h3 className="text-2xl font-semibold mt-6 mb-3">Vision</h3>
          <p>
            ICE-BLOCKPAD aims to be the benchmark for fair-launch platforms by setting new standards for trust, security, and decentralization. Through cutting-edge blockchain integration and a permissionless approach, the platform ensures seamless token and NFT launches while driving mainstream adoption of decentralized finance.
          </p>
        </section>

        <hr className="my-8" />

        <section className="mb-12">
          <h2 className="text-3xl font-semibold mb-4">2. Core Features & Innovation</h2>
          
          <h3 className="text-2xl font-semibold mt-6 mb-3">Token and NFT collection Launch Mechanism</h3>
          <p>
            ICE-BLOCKPAD operates on a trustless, permissionless launch framework that eliminates centralized control and ensures equitable token distribution through:
          </p>
          <ul className="list-disc pl-6 mb-4">
            <li><strong>Fair-Launch: No private sales or pre-allocations</strong>, ensuring everyone participates equally.</li>
            <li><strong>Presale-Launch: Includes private sales or pre-allocations.</strong></li>
            <li><strong>Transparent pricing mechanisms</strong>, reducing volatility and market manipulation.</li>
            <li><strong>On-chain governance</strong>, allowing token holders to influence launch conditions.</li>
          </ul>
          
          <h3 className="text-2xl font-semibold mt-6 mb-3">Decentralized Exchange (DEX) Integration</h3>
          <p>
            The ICE-BLOCKPAD DEX enables:
          </p>
          <ul className="list-disc pl-6 mb-4">
            <li><strong>Non-custodial trading</strong> – Users retain full control of their assets.</li>
            <li><strong>Multi-chain support</strong> – Ensuring seamless cross-chain interactions.</li>
            <li><strong>Optimized liquidity management</strong> – Auto-balancing pools to maintain deep liquidity.</li>
            <li><strong>Advanced trading tools</strong> – Limit orders, market orders, and algorithmic trading support.</li>
          </ul>
          
          <h3 className="text-2xl font-semibold mt-6 mb-3">Liquidity Locking & Staking</h3>
          <ul className="list-disc pl-6 mb-4">
            <li>Liquidity providers can lock liquidity to prevent rug pulls and enhance security.</li>
            <li>Users can stake tokens to earn passive rewards and governance influence.</li>
          </ul>
          
          <h3 className="text-2xl font-semibold mt-6 mb-3">Cross-Chain Compatibility</h3>
          <ul className="list-disc pl-6 mb-4">
            <li>ICE-BLOCKPAD is built for seamless multi-chain interactions, enabling projects to launch on multiple blockchains simultaneously.</li>
          </ul>
          
          <h3 className="text-2xl font-semibold mt-6 mb-3">Anti-Bot Mechanisms</h3>
          <ul className="list-disc pl-6 mb-4">
            <li>Advanced <strong>sniper bot detection</strong> and <strong>cooldown enforcement</strong> prevent market manipulation.</li>
          </ul>
          
          <h3 className="text-2xl font-semibold mt-6 mb-3">NFT & Token Launch Support</h3>
          <ul className="list-disc pl-6 mb-4">
            <li>NFT creators can launch and distribute assets through the same fair-launch framework used for tokens.</li>
          </ul>
        </section>

        <hr className="my-8" />

        <section className="mb-12">
          <h2 className="text-3xl font-semibold mb-4">3. Token Launchpad Model</h2>
          <p>
            ICE-BLOCKPAD supports multiple launch models to cater to different project needs:
          </p>
          <ul className="list-disc pl-6 mb-4">
            <li><strong>Presale Model</strong> – Traditional token sale with allocation limits.</li>
            <li><strong>Fair Launch Model</strong> – Open launch with transparent distribution algorithms.</li>
            <li><strong>Dutch Auction Model</strong> – Market-driven price discovery.</li>
            <li><strong>Batch Auction Model</strong> – Participants receive tokens at a uniform price.</li>
          </ul>
          
          <h3 className="text-2xl font-semibold mt-6 mb-3">For Projects</h3>
          <p>
            ICE-BLOCKPAD provides end-to-end support for token issuers:
          </p>
          <ul className="list-disc pl-6 mb-4">
            <li><strong>Automated smart contract deployment</strong> with built-in security mechanisms.</li>
            <li><strong>KYC verification and audit services</strong> via trusted partners.</li>
            <li><strong>Liquidity provisioning and automated market-making tools.</strong></li>
            <li><strong>Integrated vesting solutions</strong> to prevent early dumps.</li>
          </ul>
          
          <h3 className="text-2xl font-semibold mt-6 mb-3">For Investors</h3>
          <p>
            Investors benefit from:
          </p>
          <ul className="list-disc pl-6 mb-4">
            <li><strong>Transparent project vetting.</strong></li>
            <li><strong>Tiered participation based on $BPAD staking.</strong></li>
            <li><strong>Rug-pull protection</strong> via locked liquidity and vesting schedules.</li>
            <li><strong>Real-time portfolio tracking and analytics.</strong></li>
          </ul>
          
          <h3 className="text-2xl font-semibold mt-6 mb-3">Participation Tiers (Currently for reference purpose only)</h3>
          <div className="overflow-x-auto">
            <table className="min-w-full border-collapse border border-gray-300 dark:border-gray-700">
              <thead>
                <tr className="bg-gray-100 dark:bg-gray-800">
                  <th className="border border-gray-300 dark:border-gray-700 px-4 py-2">Tier</th>
                  <th className="border border-gray-300 dark:border-gray-700 px-4 py-2">$BPAD Staking Requirement</th>
                  <th className="border border-gray-300 dark:border-gray-700 px-4 py-2">Benefits</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border border-gray-300 dark:border-gray-700 px-4 py-2">Bronze</td>
                  <td className="border border-gray-300 dark:border-gray-700 px-4 py-2">1,000 $BPAD</td>
                  <td className="border border-gray-300 dark:border-gray-700 px-4 py-2">Basic allocation, 24h access after public round</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 dark:border-gray-700 px-4 py-2">Silver</td>
                  <td className="border border-gray-300 dark:border-gray-700 px-4 py-2">5,000 $BPAD</td>
                  <td className="border border-gray-300 dark:border-gray-700 px-4 py-2">2x allocation, 12h early access before public</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 dark:border-gray-700 px-4 py-2">Gold</td>
                  <td className="border border-gray-300 dark:border-gray-700 px-4 py-2">20,000 $BPAD</td>
                  <td className="border border-gray-300 dark:border-gray-700 px-4 py-2">5x allocation, 24h early access, reduced fees</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 dark:border-gray-700 px-4 py-2">Platinum</td>
                  <td className="border border-gray-300 dark:border-gray-700 px-4 py-2">50,000 $BPAD</td>
                  <td className="border border-gray-300 dark:border-gray-700 px-4 py-2">10x allocation, 48h early access, zero fees, exclusive pools</td>
                </tr>
                <tr>
                  <td className="border border-gray-300 dark:border-gray-700 px-4 py-2">Diamond</td>
                  <td className="border border-gray-300 dark:border-gray-700 px-4 py-2">100,000 $BPAD</td>
                  <td className="border border-gray-300 dark:border-gray-700 px-4 py-2">Guaranteed allocation, 72h early access, zero fees, private sale access</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        <hr className="my-8" />

        <section className="mb-12">
          <h2 className="text-3xl font-semibold mb-4">4. Governance & Community Control</h2>
          <p>
            ICE-BLOCKPAD is governed by its community through a <strong>Decentralized Autonomous Organization (DAO)</strong>, ensuring a self-sustaining, user-driven ecosystem. Governance mechanisms include:
          </p>
          <ul className="list-disc pl-6 mb-4">
            <li><strong>Proposal & Voting System</strong> – Token holders can propose and vote on platform updates.</li>
            <li><strong>Treasury Management</strong> – Community-controlled fund allocation for development and partnerships.</li>
            <li><strong>Security Council</strong> – A decentralized task force ensuring platform integrity.</li>
          </ul>
        </section>

        <hr className="my-8" />

        <section className="mb-12">
          <h2 className="text-3xl font-semibold mb-4">5. Security Measures</h2>
          <p>
            Security is a top priority for ICE-BLOCKPAD, with safeguards including:
          </p>
          <ul className="list-disc pl-6 mb-4">
            <li><strong>Audited Smart Contracts</strong> – Partnering with VITAL BLOCK for rigorous security assessments.</li>
            <li><strong>Bug Bounty Program</strong> – Incentivizing ethical hackers to identify vulnerabilities.</li>
            <li><strong>Multi-Signature Wallets</strong> – Enhancing protocol fund security.</li>
            <li><strong>Time-Locked Protocol Changes</strong> – Ensuring transparency in governance updates.</li>
          </ul>
        </section>

        <hr className="my-8" />

        <section className="mb-12">
          <h2 className="text-3xl font-semibold mb-4">6. Conclusion</h2>
          <p>
            ICE-BLOCKPAD is redefining decentralized fair-launch platforms by ensuring equal opportunity, transparency, and community-driven growth. Through a robust governance model, cutting-edge security, and a comprehensive launch ecosystem, ICE-BLOCKPAD is positioned to lead the next evolution of decentralized finance.
          </p>
          <p>
            For partnerships, inquiries, and launch applications, contact: <strong>support@blockpad.fun</strong>.
          </p>
        </section>
      </div>

      {/* Navigation Buttons */}
      <div className="mt-12 flex justify-between">
        <div className="border-2 border-gray-400 dark:border-gray-600 rounded-md p-2">
          <a href="/mission&vision" className="px-6 py-3 text-gray-800 dark:text-gray-200 font-semibold hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
            ← Previous: Mission & Vision
          </a>
        </div>
        <a href="/unique-features" className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-md shadow-md hover:bg-blue-700 transition-colors">
          Next: Features →
        </a>
      </div>
    </div>
  )
} 