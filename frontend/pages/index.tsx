import { useState, useEffect } from 'react';
import { useRouter } from 'next/router';
import { BrowserWallet } from '@meshsdk/core';

export default function Home() {
  const router = useRouter();
  const [walletAddress, setWalletAddress] = useState<string>('');
  const [balance, setBalance] = useState<string>('0');
  const [connected, setConnected] = useState(false);
  const [connecting, setConnecting] = useState(false);
  const [hasEternl, setHasEternl] = useState(false);
  const [checking, setChecking] = useState(true);
  const [error, setError] = useState('');

  // Check for Eternl on mount
  useEffect(() => {
    const checkWallet = () => {
      const cardano = (window as any).cardano;
      const eternlFound = !!cardano?.eternl;
      setHasEternl(eternlFound);
      setChecking(false);
      console.log('Eternl detected:', eternlFound);
    };
    setTimeout(checkWallet, 800);
  }, []);

  // Direct connect to Eternl - NO MODAL NEEDED
  const connectEternl = async () => {
    setConnecting(true);
    setError('');
    
    try {
      const cardano = (window as any).cardano;
      
      if (!cardano?.eternl) {
        setError('Eternl not found. Please install the extension.');
        setConnecting(false);
        return;
      }

      console.log('Enabling Eternl...');
      
      // Direct enable - this triggers Eternl popup
      const api = await cardano.eternl.enable();
      
      console.log('Eternl enabled!', api);
      
      // Get address
      const addresses = await api.getUsedAddresses();
      const addr = addresses[0] || (await api.getUnusedAddresses())[0];
      
      if (addr) {
        // Convert hex to bech32 using MeshJS
        const wallet = await BrowserWallet.enable('eternl');
        const bech32Addr = await wallet.getChangeAddress();
        setWalletAddress(bech32Addr);
        
        // Get balance
        const lovelace = await wallet.getLovelace();
        setBalance((parseInt(lovelace) / 1000000).toFixed(2));
        
        setConnected(true);
        console.log('Connected! Address:', bech32Addr);
        
        // Store in sessionStorage for dashboard
        sessionStorage.setItem('walletAddress', bech32Addr);
        sessionStorage.setItem('walletBalance', (parseInt(lovelace) / 1000000).toFixed(2));
        
        // Redirect to dashboard
        setTimeout(() => router.push('/dashboard'), 1500);
      }
    } catch (err: any) {
      console.error('Connection error:', err);
      if (err.message?.includes('canceled') || err.code === -3) {
        setError('Connection cancelled. Click Connect and approve in Eternl popup.');
      } else {
        setError(err.message || 'Connection failed. Try again.');
      }
    }
    
    setConnecting(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900">
      {/* Header */}
      <header className="border-b border-purple-500/30 bg-black/50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <span className="text-4xl">🤖</span>
            <div>
              <h1 className="text-2xl font-bold text-white">Cardano Life Agents</h1>
              <p className="text-purple-400 text-sm">Powered by Masumi Network</p>
            </div>
          </div>
          {connected && (
            <div className="bg-green-500/20 text-green-400 px-4 py-2 rounded-lg">
              ✓ {balance} ₳
            </div>
          )}
        </div>
      </header>

      {/* Main */}
      <main className="max-w-4xl mx-auto px-4 py-12">
        <div className="text-center mb-10">
          <div className="inline-block px-4 py-2 bg-purple-500/20 rounded-full text-purple-300 text-sm mb-4">
            🏆 Cardano Hackathon Asia 2025 | Track 2: AI Agents | $65,000 Prize
          </div>
          <h1 className="text-5xl font-bold text-white mb-4">Cardano Life Agents</h1>
          <p className="text-xl text-purple-300">AI-Powered Digital Companions on Cardano</p>
        </div>

        {/* Connection Card */}
        <div className="bg-gray-800/70 border border-purple-500/30 rounded-2xl p-8 mb-10">
          {checking ? (
            <div className="text-center py-8">
              <div className="animate-spin text-4xl mb-4">⏳</div>
              <p className="text-gray-400">Checking for wallet...</p>
            </div>
          ) : connected ? (
            <div className="text-center py-4">
              <div className="text-6xl mb-4">✅</div>
              <h2 className="text-2xl font-bold text-green-400 mb-2">Connected!</h2>
              <p className="text-white text-xl mb-2">{balance} ₳</p>
              <p className="text-gray-400 text-sm font-mono mb-4">{walletAddress?.slice(0, 20)}...{walletAddress?.slice(-8)}</p>
              <p className="text-purple-400 animate-pulse">Redirecting to dashboard...</p>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="text-center">
                <div className="text-5xl mb-4">👛</div>
                <h2 className="text-2xl font-bold text-white mb-2">Connect Your Wallet</h2>
                <p className="text-gray-400">
                  {hasEternl ? 'Eternl detected! Click below to connect.' : 'Please install Eternl wallet extension.'}
                </p>
              </div>

              {/* Error Message */}
              {error && (
                <div className="bg-red-500/20 border border-red-500/50 text-red-400 px-4 py-3 rounded-lg text-center">
                  ⚠️ {error}
                </div>
              )}

              {/* DIRECT CONNECT BUTTON - No Modal! */}
              {hasEternl ? (
                <button
                  onClick={connectEternl}
                  disabled={connecting}
                  className="w-full bg-purple-600 hover:bg-purple-700 disabled:bg-purple-600/50 text-white py-4 rounded-xl font-bold text-lg transition-colors flex items-center justify-center gap-3"
                >
                  {connecting ? (
                    <>
                      <span className="animate-spin">⏳</span>
                      Connecting... Check Eternl popup!
                    </>
                  ) : (
                    <>
                      <span>🔗</span>
                      Connect Eternl Wallet
                    </>
                  )}
                </button>
              ) : (
                <a
                  href="https://eternl.io"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-xl font-bold text-lg text-center"
                >
                  📥 Install Eternl Wallet
                </a>
              )}

              {hasEternl && (
                <p className="text-center text-green-400 text-sm">
                  <span className="inline-block w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse"></span>
                  Eternl wallet ready - Click button above
                </p>
              )}

              {/* Instructions */}
              <div className="bg-gray-700/30 rounded-lg p-4 text-sm text-gray-400">
                <p className="font-medium text-white mb-2">📋 Connection Steps:</p>
                <ol className="list-decimal list-inside space-y-1">
                  <li>Click "Connect Eternl Wallet" above</li>
                  <li>Eternl popup will appear</li>
                  <li>Click <span className="text-green-400 font-bold">Connect</span> in the popup</li>
                  <li>You'll be redirected to dashboard</li>
                </ol>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex-1 h-px bg-gray-700"></div>
                <span className="text-gray-500 text-sm">or</span>
                <div className="flex-1 h-px bg-gray-700"></div>
              </div>

              <button
                onClick={() => router.push('/dashboard')}
                className="w-full bg-gray-700 hover:bg-gray-600 text-white py-4 rounded-xl font-medium"
              >
                🎮 Continue in Demo Mode
              </button>
              <p className="text-center text-gray-500 text-sm">
                Explore all features without connecting
              </p>
            </div>
          )}
        </div>

        {/* Features */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
          {[
            { icon: '💬', title: 'AI Chat', desc: 'Gemini 2.0' },
            { icon: '📚', title: 'Help', desc: 'RAG Knowledge' },
            { icon: '💰', title: 'DeFi', desc: 'Yield Optimizer' },
            { icon: '🔧', title: 'Builder', desc: 'dApp Code' },
          ].map((f, i) => (
            <div key={i} className="bg-gray-800/50 border border-purple-500/20 rounded-xl p-4 text-center">
              <div className="text-3xl mb-2">{f.icon}</div>
              <h3 className="text-white font-bold text-sm">{f.title}</h3>
              <p className="text-gray-500 text-xs">{f.desc}</p>
            </div>
          ))}
        </div>

        <div className="text-center text-gray-500 text-sm">
          Cardano • Masumi • Gemini 2.0 • BigQuery • Aiken • MeshJS
        </div>
      </main>

      <footer className="border-t border-purple-500/20 py-6 mt-8 text-center text-gray-500 text-sm">
        © 2025 Agentic Architects | Cardano Hackathon Asia 2025
      </footer>
    </div>
  );
}
