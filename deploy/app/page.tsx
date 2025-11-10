import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-4xl font-bold mb-6">Welcome to ICE-BLOCKPAD</h1>
      
      <div className="prose dark:prose-invert max-w-none">
        <p className="text-xl mb-6">
        ICE BLOCKPAD is the leading Fair Launchpad and Decentralized Exchange on the ICE OPEN NETWORK, 
        empowering projects with secure, transparent, and community-driven fundraising solutions.
        </p>

        <p className="text-xl mb-6">
        Built to eliminate unfair advantages, ICE BLOCKPAD ensures equal opportunities for investors and projects alike. 
        </p>

        <p className="text-xl mb-6">
        With its permissionless and trustless environment, users can participate in fair token launches while enjoying seamless trading experiences.
        </p>

        <p className="text-xl mb-6">
        ...bringing decentralization closer to you!
        </p>

        <div className="p-6 rounded-lg border border-gray-200 dark:border-gray-800">
          <h3 className="text-lg font-semibold mb-2">Security First</h3>
          <p>
            Security is our top priority. Our network implements state-of-the-art
            protocols to ensure the safety of your assets and data.
          </p>
        </div>

        </div>
        <div className="flex gap-4 mt-6">
          
          <a
            href="/mission&vision"
            className="inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
          >
            Learn More
          </a>
        </div>
      </div>
      
  );
}
