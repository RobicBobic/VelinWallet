import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, BarChart, Bar } from 'recharts';
import { Menu, X, Wallet, TrendingUp, BarChart2, Shield, Zap, Globe, ChevronDown, Users, Activity, Award, Lock, Clock, DollarSign, Smartphone, Cloud, Code, CheckCircle, ArrowRight, Star, Layers, RefreshCw, Bell, Download, Settings, Search, Filter, Eye, ExternalLink, Copy, Check } from 'lucide-react';
import './velin-wallet.css';
import logo from './logo.png';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('holdings');
  const [expandedFaq, setExpandedFaq] = useState(null);
  const [showWalletModal, setShowWalletModal] = useState(false);
  const [walletAddress, setWalletAddress] = useState('');
  const [isConnected, setIsConnected] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [activeFilter, setActiveFilter] = useState('all');
  const [copiedAddress, setCopiedAddress] = useState(null);
  const [notification, setNotification] = useState(null);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const showNotification = (message, type = 'success') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  };

  const chartData = [
    { name: 'Jan', value: 4000, volume: 2400 },
    { name: 'Feb', value: 3000, volume: 1398 },
    { name: 'Mar', value: 5000, volume: 9800 },
    { name: 'Apr', value: 4500, volume: 3908 },
    { name: 'May', value: 6000, volume: 4800 },
    { name: 'Jun', value: 7500, volume: 3800 },
    { name: 'Jul', value: 8200, volume: 4300 },
    { name: 'Aug', value: 9100, volume: 5200 },
    { name: 'Sep', value: 8800, volume: 4900 },
    { name: 'Oct', value: 10500, volume: 6100 },
    { name: 'Nov', value: 11200, volume: 6800 },
    { name: 'Dec', value: 12500, volume: 7200 },
  ];

  const performanceData = [
    { period: '24h', change: '+4.35%', value: '+$5,230' },
    { period: '7d', change: '+12.8%', value: '+$15,420' },
    { period: '30d', change: '+28.5%', value: '+$32,150' },
    { period: '1y', change: '+156.3%', value: '+$95,680' },
  ];

  const leaderboardData = [
    { rank: 1, address: '0x742d...3f9a', name: 'CryptoWhale', pnl: '+$125,420', winRate: '94.2%', trades: 1247, badge: 'DIAMOND', totalValue: '$2.5M' },
    { rank: 2, address: '0x8a1b...7c2e', name: 'DiamondHands', pnl: '+$98,750', winRate: '91.8%', trades: 1089, badge: 'PLATINUM', totalValue: '$1.8M' },
    { rank: 3, address: '0x3d9f...1a4b', name: 'MoonTrader', pnl: '+$87,320', winRate: '89.5%', trades: 956, badge: 'GOLD', totalValue: '$1.5M' },
    { rank: 4, address: '0x5e2c...8d7f', name: 'BullRun2024', pnl: '+$76,890', winRate: '88.1%', trades: 834, badge: 'GOLD', totalValue: '$1.2M' },
    { rank: 5, address: '0x9b4a...2e6c', name: 'DefiMaster', pnl: '+$65,210', winRate: '86.7%', trades: 723, badge: 'SILVER', totalValue: '$980K' },
    { rank: 6, address: '0x1c7e...5f9d', name: 'YieldFarmer', pnl: '+$58,940', winRate: '85.3%', trades: 687, badge: 'SILVER', totalValue: '$850K' },
    { rank: 7, address: '0x4f8d...3a1b', name: 'NFTCollector', pnl: '+$52,760', winRate: '83.9%', trades: 612, badge: 'BRONZE', totalValue: '$720K' },
    { rank: 8, address: '0x7a3c...6e2f', name: 'SwapKing', pnl: '+$47,580', winRate: '82.5%', trades: 589, badge: 'BRONZE', totalValue: '$650K' },
    { rank: 9, address: '0x2b5d...9f1c', name: 'StakeMaster', pnl: '+$42,150', winRate: '81.2%', trades: 542, badge: 'BRONZE', totalValue: '$580K' },
    { rank: 10, address: '0x6e9a...4c7b', name: 'LiquidityPro', pnl: '+$38,920', winRate: '80.1%', trades: 498, badge: 'BRONZE', totalValue: '$520K' },
  ];

  const features = [
    {
      icon: <BarChart2 size={32} />,
      title: 'Advanced Analytics',
      description: 'Track your portfolio performance with real-time charts, detailed analytics, and comprehensive insights across all your wallets and assets.',
      benefits: ['Real-time data updates', 'Historical performance tracking', 'Custom date ranges', 'Export analytics reports']
    },
    {
      icon: <Globe size={32} />,
      title: 'Multi-Chain Support',
      description: 'Connect and analyze wallets across 50+ blockchains including Ethereum, Solana, BSC, Polygon, Avalanche, Arbitrum, and many more.',
      benefits: ['50+ blockchain networks', 'Automatic chain detection', 'Cross-chain portfolio view', 'Multi-wallet management']
    },
    {
      icon: <Zap size={32} />,
      title: 'Real-Time Tracking',
      description: 'Get instant updates on your holdings, transactions, and market movements with live data feeds and push notifications.',
      benefits: ['Live price updates', 'Transaction alerts', 'Portfolio notifications', 'Market trend analysis']
    },
    {
      icon: <Shield size={32} />,
      title: 'Secure & Private',
      description: 'Your data is encrypted end-to-end. We never store your private keys or sensitive information. Full read-only access to protect your assets.',
      benefits: ['End-to-end encryption', 'No private key storage', 'Read-only access', 'SOC 2 compliant']
    },
    {
      icon: <TrendingUp size={32} />,
      title: 'Profit & Loss Analysis',
      description: 'Comprehensive P&L tracking with tax reporting features, historical performance metrics, and detailed cost basis calculations.',
      benefits: ['Automated P&L calculation', 'Tax report generation', 'Cost basis tracking', 'Realized vs unrealized gains']
    },
    {
      icon: <Wallet size={32} />,
      title: 'Portfolio Management',
      description: 'Manage multiple wallets in one place with custom tags, notes, portfolio grouping, and intelligent asset categorization.',
      benefits: ['Multi-wallet dashboard', 'Custom portfolio groups', 'Asset categorization', 'Performance benchmarking']
    },
    {
      icon: <Lock size={32} />,
      title: 'Bank-Level Security',
      description: 'Military-grade encryption and security protocols ensure your data is always protected with multiple layers of security.',
      benefits: ['256-bit encryption', 'Two-factor authentication', 'Audit logs', 'IP whitelisting']
    },
    {
      icon: <Clock size={32} />,
      title: 'Historical Data',
      description: 'Access complete transaction history, historical balances, and time-travel through your portfolio to see how it evolved.',
      benefits: ['Complete transaction history', 'Historical balance tracking', 'Time-based snapshots', 'Trend analysis']
    },
    {
      icon: <Bell size={32} />,
      title: 'Smart Alerts',
      description: 'Set custom alerts for price movements, large transactions, portfolio milestones, and market opportunities.',
      benefits: ['Price alerts', 'Transaction notifications', 'Portfolio thresholds', 'Market signals']
    },
  ];

  const blockchains = [
    { name: 'Ethereum', symbol: 'ETH', color: '#627EEA' },
    { name: 'Solana', symbol: 'SOL', color: '#14F195' },
    { name: 'Binance Smart Chain', symbol: 'BSC', color: '#F3BA2F' },
    { name: 'Polygon', symbol: 'MATIC', color: '#8247E5' },
    { name: 'Avalanche', symbol: 'AVAX', color: '#E84142' },
    { name: 'Arbitrum', symbol: 'ARB', color: '#28A0F0' },
    { name: 'Optimism', symbol: 'OP', color: '#FF0420' },
    { name: 'Base', symbol: 'BASE', color: '#0052FF' },
  ];

  const pricingPlans = [
    {
      name: 'Free',
      price: '$0',
      period: 'forever',
      description: 'Perfect for getting started with crypto tracking',
      features: [
        'Connect up to 3 wallets',
        'Basic portfolio tracking',
        '24-hour price updates',
        'Transaction history (30 days)',
        'Community support',
        'Mobile app access'
      ],
      cta: 'Get Started',
      popular: false
    },
    {
      name: 'Pro',
      price: '$19',
      period: 'per month',
      description: 'Advanced features for serious traders',
      features: [
        'Unlimited wallet connections',
        'Real-time portfolio tracking',
        'Advanced analytics & insights',
        'Complete transaction history',
        'Tax report generation',
        'Priority support',
        'API access',
        'Custom alerts & notifications',
        'Portfolio performance reports'
      ],
      cta: 'Start Free Trial',
      popular: true
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      period: 'contact us',
      description: 'Tailored solutions for institutions',
      features: [
        'Everything in Pro',
        'Dedicated account manager',
        'Custom integrations',
        'White-label options',
        'Advanced security features',
        'SLA guarantees',
        'Custom reporting',
        'Team collaboration tools',
        'On-premise deployment'
      ],
      cta: 'Contact Sales',
      popular: false
    }
  ];

  const testimonials = [
    {
      name: 'Sarah Chen',
      role: 'DeFi Trader',
      content: 'Velin Wallet has completely transformed how I manage my crypto portfolio. The real-time analytics and multi-chain support are game-changers.',
      rating: 5
    },
    {
      name: 'Michael Rodriguez',
      role: 'Crypto Investor',
      content: 'The tax reporting feature alone is worth the subscription. Saved me countless hours during tax season and the reports are incredibly detailed.',
      rating: 5
    },
    {
      name: 'Emily Thompson',
      role: 'NFT Collector',
      content: 'Best portfolio tracker I have used. The interface is intuitive, the data is accurate, and the customer support team is outstanding.',
      rating: 5
    }
  ];

  const faqs = [
    { 
      question: 'What is Velin Wallet and how does it work?', 
      answer: 'Velin Wallet is a comprehensive cryptocurrency portfolio tracking and analytics platform. It connects to your existing crypto wallets in read-only mode, providing real-time insights, performance tracking, and advanced analytics across 50+ blockchains. Simply connect your wallet address, and our platform automatically fetches and analyzes your holdings, transactions, and performance metrics without ever accessing your private keys.' 
    },
    { 
      question: 'Which wallets and blockchains are supported?', 
      answer: 'We support all major blockchain wallets including MetaMask, Phantom, Trust Wallet, Ledger, Trezor, Coinbase Wallet, and more. Our platform works across 50+ networks including Ethereum, Solana, Binance Smart Chain, Polygon, Avalanche, Arbitrum, Optimism, Base, Fantom, Cronos, and many others. We continuously add support for new chains and wallets based on user demand.' 
    },
    { 
      question: 'Is Velin Wallet free to use?', 
      answer: 'Yes! Velin Wallet offers a free tier that includes essential features like portfolio tracking for up to 3 wallets, basic analytics, and 30-day transaction history. Our Pro plan ($19/month) unlocks unlimited wallets, real-time tracking, advanced analytics, tax reporting, and API access. Enterprise plans with custom features are available for institutions.' 
    },
    {
      question: 'How secure is my data with Velin Wallet?',
      answer: 'Security is our top priority. We use bank-level 256-bit encryption for all data transmission and storage. We never store your private keys or seed phrases - our platform only requires your public wallet address for read-only access. All data is encrypted end-to-end, and we are SOC 2 compliant. We also offer two-factor authentication, IP whitelisting, and maintain comprehensive audit logs for enterprise users.'
    },
    {
      question: 'Can I track multiple wallets at once?',
      answer: 'Absolutely! Free users can track up to 3 wallets, while Pro and Enterprise users can track unlimited wallets across different blockchains. You can create custom portfolio groups, set up consolidated views, and get comprehensive analytics across all your holdings in one unified dashboard. Perfect for managing personal portfolios, business treasuries, or client accounts.'
    },
    {
      question: 'Do you offer tax reporting features?',
      answer: 'Yes! Our Pro and Enterprise plans include comprehensive tax reporting features. We automatically calculate your capital gains and losses, generate detailed transaction reports compatible with major tax software, and provide cost basis tracking. Our reports support FIFO, LIFO, and HIFO accounting methods and can be exported in multiple formats including CSV, PDF, and direct integration with TurboTax and other tax platforms.'
    },
    {
      question: 'How accurate is the portfolio valuation?',
      answer: 'We aggregate price data from multiple trusted sources including CoinGecko, CoinMarketCap, and direct DEX/CEX APIs to ensure the most accurate valuations. Prices are updated in real-time for Pro users and every 24 hours for free users. Our system also accounts for token decimals, network fees, and includes support for LP tokens, staked assets, and NFTs.'
    },
    {
      question: 'Can I set up alerts and notifications?',
      answer: 'Yes! Pro and Enterprise users can set up custom alerts for various events including price movements (both up and down), large transactions in/out of wallets, portfolio value thresholds, and specific token activities. Notifications can be delivered via email, SMS, push notifications, or webhooks for automated systems.'
    },
    {
      question: 'Is there an API available for developers?',
      answer: 'Yes! Our Pro and Enterprise plans include full API access. The Velin Wallet API allows you to programmatically access portfolio data, transaction history, analytics, and more. We provide comprehensive documentation, code examples in multiple languages, and webhook support for real-time events. Rate limits vary by plan tier.'
    },
    {
      question: 'What kind of customer support do you offer?',
      answer: 'Free users have access to our community forum and knowledge base. Pro users receive email support with 24-hour response times. Enterprise customers get dedicated account managers, priority support with 1-hour response SLAs, and can schedule video calls for onboarding and training. Our support team includes crypto experts who understand the technical aspects of blockchain and DeFi.'
    }
  ];

  const stats = [
    { icon: <Users size={24} />, value: '50K+', label: 'Active Users', change: '+12% this month' },
    { icon: <Activity size={24} />, value: '$2.5B+', label: 'Assets Tracked', change: '+25% this quarter' },
    { icon: <BarChart2 size={24} />, value: '15M+', label: 'Transactions', change: '+8% this week' },
    { icon: <Award size={24} />, value: '99.9%', label: 'Uptime', change: 'Last 365 days' },
  ];

  const handleConnectWallet = () => {
    if (walletAddress.trim()) {
      setIsConnected(true);
      setShowWalletModal(false);
      showNotification('Wallet connected successfully');
      setTimeout(() => {
        const shortAddress = `${walletAddress.substring(0, 6)}...${walletAddress.substring(walletAddress.length - 4)}`;
        console.log(`Connected wallet: ${shortAddress}`);
      }, 500);
    } else {
      showNotification('Please enter a valid wallet address', 'error');
    }
  };

  const handleDisconnectWallet = () => {
    setIsConnected(false);
    setWalletAddress('');
    showNotification('Wallet disconnected successfully');
  };

  const handleGetStarted = () => {
    setShowWalletModal(true);
  };

  const handleViewDocs = () => {
    showNotification('Opening documentation...');
    setTimeout(() => {
      window.open('https://docs.velinwallet.com', '_blank');
    }, 500);
  };

  const handleJoinCommunity = () => {
    showNotification('Joining Discord community...');
    setTimeout(() => {
      window.open('https://discord.gg/velinwallet', '_blank');
    }, 500);
  };

  const handleViewOnExplorer = (wallet) => {
    showNotification('Opening block explorer...');
    setTimeout(() => {
      window.open(`https://etherscan.io/address/${wallet}`, '_blank');
    }, 500);
  };

  const handleUpgradeToPremium = () => {
    showNotification('Redirecting to pricing...');
    setTimeout(() => {
      document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' });
    }, 500);
  };

  const handleStartFreeTrial = () => {
    showNotification('Starting your free trial...');
    setTimeout(() => {
      setShowWalletModal(true);
    }, 1000);
  };

  const handleContactSales = () => {
    showNotification('Opening contact form...');
    setTimeout(() => {
      window.open('mailto:sales@velinwallet.com?subject=Enterprise Plan Inquiry', '_blank');
    }, 500);
  };

  const handleCopyAddress = (address, rank) => {
    navigator.clipboard.writeText(address);
    setCopiedAddress(rank);
    showNotification('Address copied to clipboard');
    setTimeout(() => setCopiedAddress(null), 2000);
  };

  const handleDownloadReport = () => {
    showNotification('Generating report...');
    setTimeout(() => {
      showNotification('Report downloaded successfully');
    }, 1500);
  };

  const handleRefreshData = () => {
    showNotification('Refreshing data...');
    setTimeout(() => {
      showNotification('Data updated successfully');
    }, 1000);
  };

  const handleExportData = () => {
    showNotification('Exporting data...');
    setTimeout(() => {
      showNotification('Data exported successfully');
    }, 1500);
  };

  const handleSearch = () => {
    showNotification('Search feature coming soon');
  };

  const handleSettings = () => {
    showNotification('Opening settings...');
  };

  const handleNotifications = () => {
    showNotification('You have 3 new notifications');
  };

  return (
    <div className="app">
      {/* Notification Toast */}
      {notification && (
        <div className={`notification ${notification.type}`}>
          {notification.type === 'success' ? <CheckCircle size={20} /> : <X size={20} />}
          <span>{notification.message}</span>
        </div>
      )}

      {/* Floating Orbs Background */}
      <div className="floating-orbs">
        <div className="orb orb-1"></div>
        <div className="orb orb-2"></div>
        <div className="orb orb-3"></div>
        <div className="orb orb-4"></div>
      </div>

      {/* Navigation */}
      <nav className="navbar" style={{ transform: `translateY(${Math.min(scrollY * 0.5, 50)}px)` }}>
        <div className="nav-container">
          <div className="nav-logo">
            <img src={logo} alt="Velin Wallet" className="logo-image" />
          </div>
          
          <div className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
            <a href="#features" onClick={() => setIsMenuOpen(false)}>Features</a>
            <a href="#analytics" onClick={() => setIsMenuOpen(false)}>Analytics</a>
            <a href="#leaderboard" onClick={() => setIsMenuOpen(false)}>Leaderboard</a>
            <a href="#pricing" onClick={() => setIsMenuOpen(false)}>Pricing</a>
            <a href="#faq" onClick={() => setIsMenuOpen(false)}>FAQ</a>
            {isConnected ? (
              <>
                <button className="btn btn-icon" onClick={handleNotifications}>
                  <Bell size={20} />
                </button>
                <button className="btn btn-icon" onClick={handleSettings}>
                  <Settings size={20} />
                </button>
                <button className="btn btn-disconnect" onClick={handleDisconnectWallet}>
                  Disconnect
                </button>
              </>
            ) : (
              <button className="btn btn-primary" onClick={handleGetStarted}>
                Connect Wallet
              </button>
            )}
          </div>

          <button className="menu-toggle" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero" style={{ transform: `translateY(${scrollY * 0.2}px)` }}>
        <div className="hero-content">
          <div className="hero-badge">
            <Zap size={16} />
            <span>Track, Analyze, Optimize Your Crypto Portfolio</span>
          </div>
          <h1 className="hero-title">
            The Most Advanced
            <span className="gradient-text"> Crypto Portfolio </span>
            Analytics Platform
          </h1>
          <p className="hero-description">
            Monitor your cryptocurrency investments across 50+ blockchains with real-time analytics, 
            advanced reporting, and institutional-grade security. Join 50,000+ traders who trust Velin Wallet 
            to manage over $2.5 billion in digital assets.
          </p>
          <div className="hero-buttons">
            <button className="btn btn-primary btn-large pulse" onClick={handleGetStarted}>
              <Wallet size={20} />
              Start Free Trial
            </button>
            <button className="btn btn-secondary btn-large" onClick={handleViewDocs}>
              View Documentation
              <ArrowRight size={20} />
            </button>
          </div>
          <div className="hero-stats">
            {stats.map((stat, index) => (
              <div key={index} className="hero-stat">
                <div className="stat-icon">{stat.icon}</div>
                <div className="stat-content">
                  <div className="stat-value">{stat.value}</div>
                  <div className="stat-label">{stat.label}</div>
                  <div className="stat-change">{stat.change}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Supported Blockchains */}
      <section className="blockchains">
        <div className="section-header">
          <h3 className="section-subtitle">Supported on 50+ Blockchains</h3>
        </div>
        <div className="blockchain-scroll">
          <div className="blockchain-track">
            {[...blockchains, ...blockchains].map((chain, index) => (
              <div key={index} className="blockchain-item">
                <div className="blockchain-icon" style={{ background: chain.color }}></div>
                <span>{chain.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="features">
        <div className="section-header">
          <h2 className="section-title">Powerful Features Built for Traders</h2>
          <p className="section-description">
            Everything you need to track, analyze, and optimize your crypto portfolio in one comprehensive platform
          </p>
        </div>
        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
              <div className="feature-icon">{feature.icon}</div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-description">{feature.description}</p>
              <ul className="feature-benefits">
                {feature.benefits.map((benefit, i) => (
                  <li key={i}>
                    <CheckCircle size={16} />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Analytics Section - Continued in next part due to length */}
      <section id="analytics" className="analytics">
        <div className="section-header">
          <h2 className="section-title">Portfolio Analytics Dashboard</h2>
          <p className="section-description">
            Comprehensive insights into your crypto holdings with real-time data and advanced visualizations
          </p>
          <div className="analytics-actions">
            <button className="btn btn-secondary btn-small" onClick={handleRefreshData}>
              <RefreshCw size={16} />
              Refresh
            </button>
            <button className="btn btn-secondary btn-small" onClick={handleDownloadReport}>
              <Download size={16} />
              Export
            </button>
            <button className="btn btn-secondary btn-small" onClick={handleSearch}>
              <Search size={16} />
              Search
            </button>
          </div>
        </div>
        
        <div className="analytics-container">
          <div className="analytics-tabs">
            <button 
              className={`tab ${activeTab === 'holdings' ? 'active' : ''}`}
              onClick={() => setActiveTab('holdings')}
            >
              <Wallet size={18} />
              Holdings
            </button>
            <button 
              className={`tab ${activeTab === 'performance' ? 'active' : ''}`}
              onClick={() => setActiveTab('performance')}
            >
              <TrendingUp size={18} />
              Performance
            </button>
            <button 
              className={`tab ${activeTab === 'transactions' ? 'active' : ''}`}
              onClick={() => setActiveTab('transactions')}
            >
              <Activity size={18} />
              Transactions
            </button>
            <button 
              className={`tab ${activeTab === 'analytics' ? 'active' : ''}`}
              onClick={() => setActiveTab('analytics')}
            >
              <BarChart2 size={18} />
              Analytics
            </button>
          </div>

          <div className="analytics-content">
            {activeTab === 'holdings' && (
              <div className="tab-content">
                <div className="portfolio-overview">
                  <div className="portfolio-stat">
                    <div className="stat-header">
                      <span className="stat-label">Total Portfolio Value</span>
                      <Eye size={16} />
                    </div>
                    <span className="stat-value">$125,420.50</span>
                    <span className="stat-change positive">+$5,230.12 (4.35%)</span>
                    <div className="stat-period">Last 24 hours</div>
                  </div>
                  <div className="portfolio-stat">
                    <div className="stat-header">
                      <span className="stat-label">Total Assets</span>
                      <Layers size={16} />
                    </div>
                    <span className="stat-value">24</span>
                    <span className="stat-detail">Across 8 blockchains</span>
                    <div className="stat-period">Updated just now</div>
                  </div>
                  <div className="portfolio-stat">
                    <div className="stat-header">
                      <span className="stat-label">Unrealized P&L</span>
                      <TrendingUp size={16} />
                    </div>
                    <span className="stat-value">+$45,680</span>
                    <span className="stat-change positive">+57.2%</span>
                    <div className="stat-period">Since initial investment</div>
                  </div>
                  <div className="portfolio-stat">
                    <div className="stat-header">
                      <span className="stat-label">24h Volume</span>
                      <Activity size={16} />
                    </div>
                    <span className="stat-value">$12,450</span>
                    <span className="stat-detail">18 transactions</span>
                    <div className="stat-period">Across all wallets</div>
                  </div>
                </div>

                <div className="performance-grid">
                  {performanceData.map((perf, index) => (
                    <div key={index} className="performance-card">
                      <div className="perf-period">{perf.period}</div>
                      <div className="perf-change positive">{perf.change}</div>
                      <div className="perf-value">{perf.value}</div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'performance' && (
              <div className="tab-content">
                <div className="chart-controls">
                  <div className="chart-title">Portfolio Value Over Time</div>
                  <div className="chart-filters">
                    <button className="filter-btn active">1Y</button>
                    <button className="filter-btn">6M</button>
                    <button className="filter-btn">3M</button>
                    <button className="filter-btn">1M</button>
                    <button className="filter-btn">1W</button>
                  </div>
                </div>
                <div className="chart-container">
                  <ResponsiveContainer width="100%" height={400}>
                    <AreaChart data={chartData}>
                      <defs>
                        <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#00d4d4" stopOpacity={0.3}/>
                          <stop offset="95%" stopColor="#00d4d4" stopOpacity={0}/>
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#1a1a2e" />
                      <XAxis dataKey="name" stroke="#888" />
                      <YAxis stroke="#888" />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: '#0f0f1e', 
                          border: '1px solid #00d4d4',
                          borderRadius: '8px'
                        }} 
                      />
                      <Area 
                        type="monotone" 
                        dataKey="value" 
                        stroke="#00d4d4" 
                        strokeWidth={3}
                        fillOpacity={1}
                        fill="url(#colorValue)"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>

                <div className="chart-container" style={{ marginTop: '2rem' }}>
                  <div className="chart-title">Trading Volume</div>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={chartData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#1a1a2e" />
                      <XAxis dataKey="name" stroke="#888" />
                      <YAxis stroke="#888" />
                      <Tooltip 
                        contentStyle={{ 
                          backgroundColor: '#0f0f1e', 
                          border: '1px solid #00d4d4',
                          borderRadius: '8px'
                        }} 
                      />
                      <Bar dataKey="volume" fill="#00d4d4" radius={[8, 8, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            )}

            {activeTab === 'transactions' && (
              <div className="tab-content">
                <div className="transactions-header">
                  <h3>Recent Transactions</h3>
                  <div className="transaction-filters">
                    <button 
                      className={`filter-btn ${activeFilter === 'all' ? 'active' : ''}`}
                      onClick={() => setActiveFilter('all')}
                    >
                      All
                    </button>
                    <button 
                      className={`filter-btn ${activeFilter === 'buy' ? 'active' : ''}`}
                      onClick={() => setActiveFilter('buy')}
                    >
                      Buy
                    </button>
                    <button 
                      className={`filter-btn ${activeFilter === 'sell' ? 'active' : ''}`}
                      onClick={() => setActiveFilter('sell')}
                    >
                      Sell
                    </button>
                    <button 
                      className={`filter-btn ${activeFilter === 'swap' ? 'active' : ''}`}
                      onClick={() => setActiveFilter('swap')}
                    >
                      Swap
                    </button>
                  </div>
                </div>
                <div className="transactions-list">
                  <div className="transaction-item">
                    <div className="transaction-info">
                      <span className="transaction-type buy">BUY</span>
                      <div className="transaction-details">
                        <span className="transaction-asset">Ethereum</span>
                        <span className="transaction-time">2 hours ago</span>
                      </div>
                    </div>
                    <div className="transaction-amounts">
                      <span className="transaction-amount">2.5 ETH</span>
                      <span className="transaction-value">$4,250.00</span>
                    </div>
                    <button className="btn btn-icon" onClick={() => handleViewOnExplorer('0x742d')}>
                      <ExternalLink size={16} />
                    </button>
                  </div>
                  <div className="transaction-item">
                    <div className="transaction-info">
                      <span className="transaction-type sell">SELL</span>
                      <div className="transaction-details">
                        <span className="transaction-asset">Bitcoin</span>
                        <span className="transaction-time">5 hours ago</span>
                      </div>
                    </div>
                    <div className="transaction-amounts">
                      <span className="transaction-amount">0.15 BTC</span>
                      <span className="transaction-value">$6,450.00</span>
                    </div>
                    <button className="btn btn-icon" onClick={() => handleViewOnExplorer('0x8a1b')}>
                      <ExternalLink size={16} />
                    </button>
                  </div>
                  <div className="transaction-item">
                    <div className="transaction-info">
                      <span className="transaction-type swap">SWAP</span>
                      <div className="transaction-details">
                        <span className="transaction-asset">USDC to SOL</span>
                        <span className="transaction-time">1 day ago</span>
                      </div>
                    </div>
                    <div className="transaction-amounts">
                      <span className="transaction-amount">2000 USDC</span>
                      <span className="transaction-value">100 SOL</span>
                    </div>
                    <button className="btn btn-icon" onClick={() => handleViewOnExplorer('0x3d9f')}>
                      <ExternalLink size={16} />
                    </button>
                  </div>
                  <div className="transaction-item">
                    <div className="transaction-info">
                      <span className="transaction-type buy">BUY</span>
                      <div className="transaction-details">
                        <span className="transaction-asset">Polygon</span>
                        <span className="transaction-time">2 days ago</span>
                      </div>
                    </div>
                    <div className="transaction-amounts">
                      <span className="transaction-amount">5000 MATIC</span>
                      <span className="transaction-value">$3,500.00</span>
                    </div>
                    <button className="btn btn-icon" onClick={() => handleViewOnExplorer('0x5e2c')}>
                      <ExternalLink size={16} />
                    </button>
                  </div>
                  <div className="transaction-item">
                    <div className="transaction-info">
                      <span className="transaction-type swap">SWAP</span>
                      <div className="transaction-details">
                        <span className="transaction-asset">ETH to USDT</span>
                        <span className="transaction-time">3 days ago</span>
                      </div>
                    </div>
                    <div className="transaction-amounts">
                      <span className="transaction-amount">1.8 ETH</span>
                      <span className="transaction-value">3000 USDT</span>
                    </div>
                    <button className="btn btn-icon" onClick={() => handleViewOnExplorer('0x9b4a')}>
                      <ExternalLink size={16} />
                    </button>
                  </div>
                </div>
                <button className="btn btn-secondary" style={{ width: '100%', marginTop: '1rem' }} onClick={handleExportData}>
                  <Download size={18} />
                  Export All Transactions
                </button>
              </div>
            )}

            {activeTab === 'analytics' && (
              <div className="tab-content">
                <div className="analytics-grid">
                  <div className="analytics-card">
                    <div className="analytics-card-header">
                      <h4>Asset Allocation</h4>
                      <DollarSign size={20} />
                    </div>
                    <div className="allocation-list">
                      <div className="allocation-item">
                        <div className="allocation-info">
                          <span className="allocation-name">Ethereum</span>
                          <span className="allocation-percentage">45.2%</span>
                        </div>
                        <div className="allocation-bar">
                          <div className="allocation-fill" style={{ width: '45.2%' }}></div>
                        </div>
                      </div>
                      <div className="allocation-item">
                        <div className="allocation-info">
                          <span className="allocation-name">Bitcoin</span>
                          <span className="allocation-percentage">28.5%</span>
                        </div>
                        <div className="allocation-bar">
                          <div className="allocation-fill" style={{ width: '28.5%' }}></div>
                        </div>
                      </div>
                      <div className="allocation-item">
                        <div className="allocation-info">
                          <span className="allocation-name">Solana</span>
                          <span className="allocation-percentage">15.8%</span>
                        </div>
                        <div className="allocation-bar">
                          <div className="allocation-fill" style={{ width: '15.8%' }}></div>
                        </div>
                      </div>
                      <div className="allocation-item">
                        <div className="allocation-info">
                          <span className="allocation-name">Others</span>
                          <span className="allocation-percentage">10.5%</span>
                        </div>
                        <div className="allocation-bar">
                          <div className="allocation-fill" style={{ width: '10.5%' }}></div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="analytics-card">
                    <div className="analytics-card-header">
                      <h4>Performance Metrics</h4>
                      <TrendingUp size={20} />
                    </div>
                    <div className="metrics-list">
                      <div className="metric-item">
                        <span className="metric-label">Best Performing Asset</span>
                        <span className="metric-value positive">SOL +156%</span>
                      </div>
                      <div className="metric-item">
                        <span className="metric-label">Average Trade Size</span>
                        <span className="metric-value">$2,340</span>
                      </div>
                      <div className="metric-item">
                        <span className="metric-label">Win Rate</span>
                        <span className="metric-value positive">68.4%</span>
                      </div>
                      <div className="metric-item">
                        <span className="metric-label">Total Fees Paid</span>
                        <span className="metric-value">$1,245</span>
                      </div>
                      <div className="metric-item">
                        <span className="metric-label">Average Hold Time</span>
                        <span className="metric-value">42 days</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Leaderboard Section */}
      <section id="leaderboard" className="leaderboard">
        <div className="section-header">
          <h2 className="section-title">Top Traders Leaderboard</h2>
          <p className="section-description">
            Discover and learn from the best-performing crypto traders on our platform
          </p>
        </div>
        
        <div className="leaderboard-container">
          <div className="leaderboard-table">
            <div className="table-header">
              <span>Rank</span>
              <span>Trader</span>
              <span>Wallet</span>
              <span>P&L</span>
              <span>Win Rate</span>
              <span>Trades</span>
              <span>Total Value</span>
              <span>Actions</span>
            </div>
            {leaderboardData.map((trader) => (
              <div key={trader.rank} className="table-row">
                <span className="rank">
                  <span className={`rank-badge rank-${trader.rank}`}>{trader.rank}</span>
                  <span className={`tier-badge tier-${trader.rank}`}>{trader.badge}</span>
                </span>
                <span className="trader-name">{trader.name}</span>
                <span className="wallet-address-cell">
                  <span className="wallet-address">{trader.address}</span>
                  <button 
                    className="btn btn-icon btn-copy" 
                    onClick={() => handleCopyAddress(trader.address, trader.rank)}
                  >
                    {copiedAddress === trader.rank ? <Check size={14} /> : <Copy size={14} />}
                  </button>
                </span>
                <span className="pnl positive">{trader.pnl}</span>
                <span className="win-rate">{trader.winRate}</span>
                <span className="trades">{trader.trades}</span>
                <span className="total-value">{trader.totalValue}</span>
                <div className="table-actions">
                  <button className="btn btn-small" onClick={() => handleViewOnExplorer(trader.address)}>
                    <Eye size={14} />
                    View
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="pricing">
        <div className="section-header">
          <h2 className="section-title">Choose Your Plan</h2>
          <p className="section-description">
            Select the perfect plan for your crypto tracking needs. Upgrade or downgrade anytime.
          </p>
        </div>

        <div className="pricing-grid">
          {pricingPlans.map((plan, index) => (
            <div key={index} className={`pricing-card ${plan.popular ? 'popular' : ''}`}>
              {plan.popular && <div className="popular-badge">MOST POPULAR</div>}
              <div className="pricing-header">
                <h3 className="plan-name">{plan.name}</h3>
                <div className="plan-price">
                  <span className="price">{plan.price}</span>
                  <span className="period">{plan.period}</span>
                </div>
                <p className="plan-description">{plan.description}</p>
              </div>
              <div className="pricing-features">
                {plan.features.map((feature, i) => (
                  <div key={i} className="pricing-feature">
                    <CheckCircle size={18} />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
              <button 
                className={`btn ${plan.popular ? 'btn-primary' : 'btn-secondary'} btn-large`}
                style={{ width: '100%' }}
                onClick={plan.name === 'Free' ? handleGetStarted : plan.name === 'Pro' ? handleStartFreeTrial : handleContactSales}
              >
                {plan.cta}
                <ArrowRight size={18} />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials">
        <div className="section-header">
          <h2 className="section-title">Trusted by Traders Worldwide</h2>
          <p className="section-description">
            See what our users have to say about their experience with Velin Wallet
          </p>
        </div>

        <div className="testimonials-grid">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="testimonial-card">
              <div className="testimonial-rating">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={18} fill="#00d4d4" stroke="#00d4d4" />
                ))}
              </div>
              <p className="testimonial-content">{testimonial.content}</p>
              <div className="testimonial-author">
                <div className="author-avatar">{testimonial.name.charAt(0)}</div>
                <div className="author-info">
                  <div className="author-name">{testimonial.name}</div>
                  <div className="author-role">{testimonial.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="faq">
        <div className="section-header">
          <h2 className="section-title">Frequently Asked Questions</h2>
          <p className="section-description">
            Everything you need to know about Velin Wallet and our services
          </p>
        </div>
        
        <div className="faq-container">
          {faqs.map((faq, index) => (
            <div key={index} className="faq-item">
              <button 
                className={`faq-question ${expandedFaq === index ? 'active' : ''}`}
                onClick={() => setExpandedFaq(expandedFaq === index ? null : index)}
              >
                <span>{faq.question}</span>
                <ChevronDown 
                  size={20} 
                  className={`chevron ${expandedFaq === index ? 'rotated' : ''}`}
                />
              </button>
              {expandedFaq === index && (
                <div className="faq-answer">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta">
        <div className="cta-content">
          <h2 className="cta-title">Ready to Take Control of Your Crypto Portfolio?</h2>
          <p className="cta-description">
            Join 50,000+ traders who trust Velin Wallet for comprehensive portfolio tracking and analytics.
            Start your free trial today - no credit card required.
          </p>
          <div className="cta-buttons">
            <button className="btn btn-primary btn-large pulse" onClick={handleGetStarted}>
              <Wallet size={20} />
              Start Free Trial
            </button>
            <button className="btn btn-secondary btn-large" onClick={handleUpgradeToPremium}>
              <Star size={20} />
              View Pricing Plans
            </button>
          </div>
          <div className="cta-features">
            <div className="cta-feature">
              <CheckCircle size={18} />
              <span>No credit card required</span>
            </div>
            <div className="cta-feature">
              <CheckCircle size={18} />
              <span>14-day free trial</span>
            </div>
            <div className="cta-feature">
              <CheckCircle size={18} />
              <span>Cancel anytime</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-section">
            <div className="footer-logo">
              <img src={logo} alt="Velin Wallet" className="logo-image" />
            </div>
            <p className="footer-description">
              The ultimate crypto wallet analytics platform for serious traders and investors.
              Track, analyze, and optimize your portfolio across 50+ blockchains.
            </p>
            <div className="footer-social">
              <button className="social-link" onClick={handleJoinCommunity}>Discord</button>
              <button className="social-link" onClick={() => showNotification('Opening Twitter...')}>Twitter</button>
              <button className="social-link" onClick={() => showNotification('Opening Telegram...')}>Telegram</button>
            </div>
          </div>
          
          <div className="footer-section">
            <h4>Product</h4>
            <a href="#features">Features</a>
            <a href="#analytics">Analytics</a>
            <a href="#leaderboard">Leaderboard</a>
            <a href="#pricing">Pricing</a>
            <button className="footer-link" onClick={handleViewDocs}>API Documentation</button>
          </div>
          
          <div className="footer-section">
            <h4>Resources</h4>
            <button className="footer-link" onClick={handleViewDocs}>Documentation</button>
            <a href="#faq">FAQ</a>
            <button className="footer-link" onClick={handleJoinCommunity}>Community</button>
            <button className="footer-link" onClick={() => showNotification('Opening blog...')}>Blog</button>
            <button className="footer-link" onClick={() => showNotification('Opening help center...')}>Help Center</button>
          </div>
          
          <div className="footer-section">
            <h4>Company</h4>
            <button className="footer-link" onClick={() => showNotification('Opening about page...')}>About Us</button>
            <button className="footer-link" onClick={() => showNotification('Opening careers page...')}>Careers</button>
            <button className="footer-link" onClick={handleContactSales}>Contact Sales</button>
            <button className="footer-link" onClick={() => showNotification('Opening press kit...')}>Press Kit</button>
          </div>

          <div className="footer-section">
            <h4>Legal</h4>
            <button className="footer-link" onClick={() => showNotification('Opening privacy policy...')}>Privacy Policy</button>
            <button className="footer-link" onClick={() => showNotification('Opening terms...')}>Terms of Service</button>
            <button className="footer-link" onClick={() => showNotification('Opening cookie policy...')}>Cookie Policy</button>
            <button className="footer-link" onClick={() => showNotification('Opening security page...')}>Security</button>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>2024 Velin Wallet. All rights reserved. Built with passion for the crypto community.</p>
          <div className="footer-links">
            <button className="footer-link" onClick={() => showNotification('Opening status page...')}>System Status</button>
            <button className="footer-link" onClick={() => showNotification('Opening changelog...')}>Changelog</button>
          </div>
        </div>
      </footer>

      {/* Wallet Connection Modal */}
      {showWalletModal && (
        <div className="modal-overlay" onClick={() => setShowWalletModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h3>Connect Your Wallet</h3>
              <button className="modal-close" onClick={() => setShowWalletModal(false)}>
                <X size={24} />
              </button>
            </div>
            <div className="modal-content">
              <p className="modal-description">
                Enter your wallet address to start tracking your portfolio. We only need read-only access.
              </p>
              <input
                type="text"
                className="wallet-input"
                placeholder="Enter wallet address (0x...)"
                value={walletAddress}
                onChange={(e) => setWalletAddress(e.target.value)}
              />
              <div className="wallet-options">
                <button className="wallet-option" onClick={() => setWalletAddress('0x742d35Cc6634C0532925a3b844Bc9e7595f3f9a')}>
                  <Wallet size={24} />
                  <div className="wallet-option-content">
                    <span className="wallet-option-name">MetaMask</span>
                    <span className="wallet-option-desc">Connect via browser extension</span>
                  </div>
                </button>
                <button className="wallet-option" onClick={() => setWalletAddress('0x8a1b47c2e3d5f6a9b0c1d2e3f4a5b6c7d8e9f0a1')}>
                  <Smartphone size={24} />
                  <div className="wallet-option-content">
                    <span className="wallet-option-name">WalletConnect</span>
                    <span className="wallet-option-desc">Scan QR code with mobile wallet</span>
                  </div>
                </button>
                <button className="wallet-option" onClick={() => setWalletAddress('0x3d9f85a2b1c4d6e7f8a9b0c1d2e3f4a5b6c7d8e9')}>
                  <Cloud size={24} />
                  <div className="wallet-option-content">
                    <span className="wallet-option-name">Coinbase Wallet</span>
                    <span className="wallet-option-desc">Connect with Coinbase account</span>
                  </div>
                </button>
              </div>
              <div className="modal-security">
                <Shield size={16} />
                <span>Your private keys stay secure. We only request read-only access.</span>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setShowWalletModal(false)}>
                Cancel
              </button>
              <button className="btn btn-primary" onClick={handleConnectWallet}>
                <Wallet size={18} />
                Connect Wallet
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;