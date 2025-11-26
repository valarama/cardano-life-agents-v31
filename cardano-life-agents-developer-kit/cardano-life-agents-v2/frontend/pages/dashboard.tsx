import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { BrowserWallet } from '@meshsdk/core';

type TabType = 'chat' | 'help' | 'config' | 'masumi' | 'defi' | 'dao' | 'builder';

interface Message {
  role: 'user' | 'agent';
  content: string;
  timestamp: Date;
  tab?: string;
}

export default function Dashboard() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<TabType>('chat');
  const [walletAddress, setWalletAddress] = useState('');
  const [balance, setBalance] = useState('0');
  const [connected, setConnected] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [agentConfig, setAgentConfig] = useState({
    name: 'CardanoHelper',
    personality: 'helpful',
    expertise: ['defi', 'nft', 'staking'],
  });

  // Load wallet data from sessionStorage or try to reconnect
  useEffect(() => {
    const loadWallet = async () => {
      // Check sessionStorage first
      const storedAddress = sessionStorage.getItem('walletAddress');
      const storedBalance = sessionStorage.getItem('walletBalance');
      
      if (storedAddress && storedBalance) {
        setWalletAddress(storedAddress);
        setBalance(storedBalance);
        setConnected(true);
        return;
      }
      
      // Try to reconnect if Eternl is available
      try {
        const cardano = (window as any).cardano;
        if (cardano?.eternl) {
          const wallet = await BrowserWallet.enable('eternl');
          const addr = await wallet.getChangeAddress();
          const lovelace = await wallet.getLovelace();
          const bal = (parseInt(lovelace) / 1000000).toFixed(2);
          
          setWalletAddress(addr);
          setBalance(bal);
          setConnected(true);
          
          sessionStorage.setItem('walletAddress', addr);
          sessionStorage.setItem('walletBalance', bal);
        }
      } catch (e) {
        console.log('Auto-reconnect failed, using demo mode');
      }
      
      // If still not connected, use demo mode
      if (!walletAddress) {
        setWalletAddress('addr_test1qzdemo...xxxxx');
        setBalance('10000.00');
      }
    };
    
    loadWallet();
  }, []);

  const isDemo = !connected;

  const sendMessage = async (customQuery?: string) => {
    const query = customQuery || input;
    if (!query.trim()) return;

    const userMsg: Message = { role: 'user', content: query, timestamp: new Date(), tab: activeTab };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/agent-query', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query,
          walletAddress,
          intent: activeTab === 'help' ? 'help' : 'chat',
          context: { balance },
          mode: activeTab === 'help' ? 'help' : 'chat',
        }),
      });
      const data = await res.json();
      const agentMsg: Message = {
        role: 'agent',
        content: data.response || data.error || 'No response',
        timestamp: new Date(),
        tab: activeTab,
      };
      setMessages(prev => [...prev, agentMsg]);
    } catch (e) {
      setMessages(prev => [...prev, {
        role: 'agent',
        content: 'Error connecting to AI. Try again.',
        timestamp: new Date(),
        tab: activeTab,
      }]);
    }
    setLoading(false);
  };

  const disconnectWallet = () => {
    sessionStorage.removeItem('walletAddress');
    sessionStorage.removeItem('walletBalance');
    setConnected(false);
    router.push('/');
  };

  const tabs: { id: TabType; icon: string; label: string }[] = [
    { id: 'chat', icon: '💬', label: 'AI Chat' },
    { id: 'help', icon: '📚', label: 'Help' },
    { id: 'config', icon: '⚙️', label: 'Config' },
    { id: 'masumi', icon: '🌐', label: 'Masumi' },
    { id: 'defi', icon: '💰', label: 'DeFi' },
    { id: 'dao', icon: '🗳️', label: 'DAO' },
    { id: 'builder', icon: '🔧', label: 'Builder' },
  ];

  const defiProtocols = [
    { name: 'Minswap', type: 'DEX', tvl: '$45M', apy: '12.5%', risk: 'Low' },
    { name: 'SundaeSwap', type: 'DEX', tvl: '$28M', apy: '8.3%', risk: 'Low' },
    { name: 'Liqwid', type: 'Lending', tvl: '$19M', apy: '6.2%', risk: 'Medium' },
    { name: 'Indigo', type: 'Synthetics', tvl: '$32M', apy: '15.1%', risk: 'High' },
  ];

  const daoProposals = [
    { id: 'CIP-95', title: 'Web-Wallet Bridge', status: 'Active', votes: '1.2M' },
    { id: 'CIP-105', title: 'Conway Bootstrapping', status: 'Active', votes: '890K' },
    { id: 'CIP-108', title: 'Governance Metadata', status: 'Passed', votes: '2.1M' },
  ];

  const helpTopics = [
    { icon: '📜', label: 'Aiken', query: 'How do I write Aiken smart contracts?' },
    { icon: '👛', label: 'MeshJS', query: 'How do I connect wallet with MeshJS?' },
    { icon: '⚡', label: 'Hydra', query: 'What is Hydra and how does it scale Cardano?' },
    { icon: '🔒', label: 'Midnight', query: 'How does Midnight provide privacy?' },
    { icon: '💰', label: 'DeFi', query: 'What DeFi protocols are on Cardano?' },
    { icon: '🌐', label: 'Masumi', query: 'How do AI agents work on Masumi?' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900">
      {/* Header */}
      <header className="border-b border-purple-500/30 bg-black/50">
        <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <span className="text-3xl">🤖</span>
            <div>
              <h1 className="text-xl font-bold text-white">Cardano Life Agents</h1>
              <p className="text-purple-400 text-xs">Dashboard</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            {isDemo ? (
              <span className="bg-yellow-500/20 text-yellow-400 px-3 py-1 rounded text-sm">
                🎮 Demo Mode
              </span>
            ) : (
              <span className="bg-green-500/20 text-green-400 px-3 py-1 rounded text-sm">
                ✓ Connected
              </span>
            )}
            <div className="text-right">
              <p className="text-white font-bold">{balance} ₳</p>
              <p className="text-gray-400 text-xs font-mono">{walletAddress.slice(0, 12)}...</p>
            </div>
            <button
              onClick={disconnectWallet}
              className="bg-gray-700 hover:bg-gray-600 text-white px-3 py-2 rounded text-sm"
            >
              {connected ? 'Disconnect' : '← Back'}
            </button>
          </div>
        </div>
      </header>

      {/* Tabs */}
      <div className="border-b border-purple-500/20 bg-black/30">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex gap-1 overflow-x-auto py-2">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'bg-purple-600 text-white'
                    : 'text-gray-400 hover:text-white hover:bg-gray-800'
                }`}
              >
                <span>{tab.icon}</span>
                <span>{tab.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <main className="max-w-7xl mx-auto px-4 py-6">
        {/* AI Chat Tab */}
        {activeTab === 'chat' && (
          <div className="bg-gray-800/50 border border-purple-500/20 rounded-xl p-6">
            <h2 className="text-xl font-bold text-white mb-4">💬 AI Assistant (Gemini 2.0)</h2>
            <div className="h-80 overflow-y-auto mb-4 space-y-3 bg-gray-900/50 rounded-lg p-4">
              {messages.filter(m => m.tab === 'chat').length === 0 ? (
                <p className="text-gray-500 text-center py-8">Start a conversation with your AI agent</p>
              ) : (
                messages.filter(m => m.tab === 'chat').slice(-10).map((m, i) => (
                  <div key={i} className={`p-3 rounded-lg ${m.role === 'user' ? 'bg-purple-600/30 ml-8' : 'bg-gray-700/50 mr-8'}`}>
                    <p className="text-white text-sm whitespace-pre-wrap">{m.content}</p>
                  </div>
                ))
              )}
              {loading && <div className="text-purple-400 animate-pulse">Thinking...</div>}
            </div>
            <div className="flex gap-2">
              <input
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && sendMessage()}
                placeholder="Ask about Cardano, DeFi, your portfolio..."
                className="flex-1 bg-gray-700 text-white rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
              <button
                onClick={() => sendMessage()}
                disabled={loading}
                className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg font-medium disabled:opacity-50"
              >
                Send
              </button>
            </div>
          </div>
        )}

        {/* Help Tab */}
        {activeTab === 'help' && (
          <div className="bg-gray-800/50 border border-purple-500/20 rounded-xl p-6">
            <h2 className="text-xl font-bold text-white mb-2">📚 Cardano Development Help</h2>
            <p className="text-gray-400 text-sm mb-4">RAG-powered knowledge from hackathon workshops</p>
            
            <div className="flex flex-wrap gap-2 mb-4">
              {helpTopics.map((topic, i) => (
                <button
                  key={i}
                  onClick={() => sendMessage(topic.query)}
                  className="bg-purple-600/20 hover:bg-purple-600/40 text-purple-300 px-3 py-2 rounded-lg text-sm"
                >
                  {topic.icon} {topic.label}
                </button>
              ))}
            </div>

            <div className="h-64 overflow-y-auto mb-4 space-y-3 bg-gray-900/50 rounded-lg p-4">
              {messages.filter(m => m.tab === 'help').length === 0 ? (
                <p className="text-gray-500 text-center py-8">📚 Click a topic or ask a question</p>
              ) : (
                messages.filter(m => m.tab === 'help').slice(-6).map((m, i) => (
                  <div key={i} className={`p-3 rounded-lg ${m.role === 'user' ? 'bg-blue-600/30 ml-8' : 'bg-gray-700/50 mr-8'}`}>
                    <p className="text-white text-sm whitespace-pre-wrap">{m.content}</p>
                  </div>
                ))
              )}
              {loading && <div className="text-purple-400 animate-pulse">Searching knowledge base...</div>}
            </div>

            <div className="flex gap-2">
              <input
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={e => e.key === 'Enter' && sendMessage()}
                placeholder="Ask about Aiken, MeshJS, Hydra, Midnight..."
                className="flex-1 bg-gray-700 text-white rounded-lg px-4 py-3 focus:outline-none"
              />
              <button onClick={() => sendMessage()} disabled={loading} className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg disabled:opacity-50">
                Ask
              </button>
            </div>

            <div className="mt-4 flex flex-wrap gap-3 text-xs">
              <a href="https://aiken-lang.org" target="_blank" className="text-purple-400 hover:underline">Aiken Docs</a>
              <a href="https://meshjs.dev" target="_blank" className="text-purple-400 hover:underline">MeshJS</a>
              <a href="https://hydra.family" target="_blank" className="text-purple-400 hover:underline">Hydra</a>
              <a href="https://midnight.network" target="_blank" className="text-purple-400 hover:underline">Midnight</a>
            </div>
          </div>
        )}

        {/* Config Tab */}
        {activeTab === 'config' && (
          <div className="bg-gray-800/50 border border-purple-500/20 rounded-xl p-6">
            <h2 className="text-xl font-bold text-white mb-4">⚙️ Agent Configuration</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="text-gray-400 text-sm">Agent Name</label>
                <input
                  value={agentConfig.name}
                  onChange={e => setAgentConfig({ ...agentConfig, name: e.target.value })}
                  className="w-full bg-gray-700 text-white rounded-lg px-4 py-3 mt-1"
                />
              </div>
              <div>
                <label className="text-gray-400 text-sm">Personality</label>
                <select
                  value={agentConfig.personality}
                  onChange={e => setAgentConfig({ ...agentConfig, personality: e.target.value })}
                  className="w-full bg-gray-700 text-white rounded-lg px-4 py-3 mt-1"
                >
                  <option value="helpful">Helpful</option>
                  <option value="professional">Professional</option>
                  <option value="friendly">Friendly</option>
                </select>
              </div>
              <div className="md:col-span-2">
                <label className="text-gray-400 text-sm">Expertise Areas</label>
                <div className="flex flex-wrap gap-2 mt-2">
                  {['defi', 'nft', 'staking', 'trading', 'governance'].map(skill => (
                    <button
                      key={skill}
                      onClick={() => {
                        const exp = agentConfig.expertise.includes(skill)
                          ? agentConfig.expertise.filter(e => e !== skill)
                          : [...agentConfig.expertise, skill];
                        setAgentConfig({ ...agentConfig, expertise: exp });
                      }}
                      className={`px-3 py-1 rounded-full text-sm ${
                        agentConfig.expertise.includes(skill) ? 'bg-purple-600 text-white' : 'bg-gray-700 text-gray-400'
                      }`}
                    >
                      {skill}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <button className="mt-6 bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg">
              Save Configuration
            </button>
          </div>
        )}

        {/* Masumi Tab */}
        {activeTab === 'masumi' && (
          <div className="bg-gray-800/50 border border-purple-500/20 rounded-xl p-6">
            <h2 className="text-xl font-bold text-white mb-4">🌐 Masumi Network</h2>
            <div className="grid md:grid-cols-3 gap-4 mb-6">
              <div className="bg-gray-700/50 rounded-lg p-4">
                <p className="text-gray-400 text-sm">Status</p>
                <p className="text-green-400 font-bold flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                  Connected
                </p>
              </div>
              <div className="bg-gray-700/50 rounded-lg p-4">
                <p className="text-gray-400 text-sm">Agent DID</p>
                <p className="text-white font-mono text-xs">did:masumi:0x7a3b...</p>
              </div>
              <div className="bg-gray-700/50 rounded-lg p-4">
                <p className="text-gray-400 text-sm">Reputation</p>
                <p className="text-yellow-400 font-bold">⭐ 4.8/5.0</p>
              </div>
            </div>
            <h3 className="text-lg font-bold text-white mb-3">Available Services</h3>
            <div className="space-y-2">
              {[
                { name: 'DAO Voting Assistant', price: '2 ADA', status: 'Active' },
                { name: 'DeFi Portfolio Planner', price: '1 ADA', status: 'Active' },
                { name: 'Market Analysis', price: '1.5 ADA', status: 'Active' },
              ].map((svc, i) => (
                <div key={i} className="flex justify-between items-center bg-gray-700/30 rounded-lg p-3">
                  <span className="text-white">{svc.name}</span>
                  <div className="flex items-center gap-3">
                    <span className="text-purple-400">{svc.price}</span>
                    <span className="text-green-400 text-sm">{svc.status}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* DeFi Tab */}
        {activeTab === 'defi' && (
          <div className="bg-gray-800/50 border border-purple-500/20 rounded-xl p-6">
            <h2 className="text-xl font-bold text-white mb-4">💰 DeFi Protocols</h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="text-gray-400 text-sm text-left">
                    <th className="pb-3">Protocol</th>
                    <th className="pb-3">Type</th>
                    <th className="pb-3">TVL</th>
                    <th className="pb-3">APY</th>
                    <th className="pb-3">Risk</th>
                    <th className="pb-3"></th>
                  </tr>
                </thead>
                <tbody>
                  {defiProtocols.map((p, i) => (
                    <tr key={i} className="border-t border-gray-700">
                      <td className="py-3 text-white font-medium">{p.name}</td>
                      <td className="py-3 text-gray-400">{p.type}</td>
                      <td className="py-3 text-white">{p.tvl}</td>
                      <td className="py-3 text-green-400">{p.apy}</td>
                      <td className="py-3">
                        <span className={`px-2 py-1 rounded text-xs ${
                          p.risk === 'Low' ? 'bg-green-500/20 text-green-400' :
                          p.risk === 'Medium' ? 'bg-yellow-500/20 text-yellow-400' :
                          'bg-red-500/20 text-red-400'
                        }`}>{p.risk}</span>
                      </td>
                      <td className="py-3">
                        <button className="text-purple-400 hover:text-purple-300 text-sm">Analyze →</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* DAO Tab */}
        {activeTab === 'dao' && (
          <div className="bg-gray-800/50 border border-purple-500/20 rounded-xl p-6">
            <h2 className="text-xl font-bold text-white mb-4">🗳️ DAO Governance</h2>
            <div className="grid md:grid-cols-2 gap-4 mb-6">
              <div className="bg-gray-700/50 rounded-lg p-4">
                <p className="text-gray-400 text-sm">Your Voting Power</p>
                <p className="text-2xl font-bold text-white">{balance} ₳</p>
              </div>
              <div className="bg-gray-700/50 rounded-lg p-4">
                <p className="text-gray-400 text-sm">Active Proposals</p>
                <p className="text-2xl font-bold text-purple-400">3</p>
              </div>
            </div>
            <h3 className="text-lg font-bold text-white mb-3">Active Proposals</h3>
            <div className="space-y-3">
              {daoProposals.map((p, i) => (
                <div key={i} className="bg-gray-700/30 rounded-lg p-4">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <span className="text-purple-400 text-sm">{p.id}</span>
                      <h4 className="text-white font-medium">{p.title}</h4>
                    </div>
                    <span className={`px-2 py-1 rounded text-xs ${
                      p.status === 'Active' ? 'bg-green-500/20 text-green-400' : 'bg-gray-500/20 text-gray-400'
                    }`}>{p.status}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-400 text-sm">{p.votes} votes</span>
                    {p.status === 'Active' && (
                      <button className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-1 rounded text-sm">
                        Vote
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Builder Tab */}
        {activeTab === 'builder' && (
          <div className="bg-gray-800/50 border border-purple-500/20 rounded-xl p-6">
            <h2 className="text-xl font-bold text-white mb-4">🔧 dApp Builder</h2>
            <p className="text-gray-400 mb-4">Generate smart contract code with AI assistance</p>
            <div className="grid md:grid-cols-2 gap-4 mb-4">
              {[
                { name: 'Token Minting', desc: 'Create fungible tokens' },
                { name: 'NFT Collection', desc: 'Launch NFT project' },
                { name: 'Vesting Contract', desc: 'Token distribution' },
                { name: 'Escrow Service', desc: 'Secure transactions' },
              ].map((t, i) => (
                <button
                  key={i}
                  className="bg-gray-700/50 hover:bg-gray-700 rounded-lg p-4 text-left"
                  onClick={() => setInput(`Generate Aiken code for: ${t.name}`)}
                >
                  <h4 className="text-white font-medium">{t.name}</h4>
                  <p className="text-gray-400 text-sm">{t.desc}</p>
                </button>
              ))}
            </div>
            <div className="bg-gray-900 rounded-lg p-4 font-mono text-sm text-green-400">
              <p className="text-gray-500">// Generated Aiken code will appear here</p>
              <p className="text-gray-500">// Click a template above to get started</p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
