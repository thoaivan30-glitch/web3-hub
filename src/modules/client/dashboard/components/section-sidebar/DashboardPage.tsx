import React from 'react';
import IconifyIcon from "@/modules/client/common/components/IconifyIcon";

const DashboardPage = () => {
  const dapps = [
    {
      id: 1,
      name: 'DeFi Exchange',
      description: 'Decentralized trading platform',
      icon: 'tabler:coins',
      color: 'bg-gradient-to-br from-[#3B82F6] to-[#A855F7]',
      rating: 4.8,
      tag: 'New',
      tagColor: 'bg-[#06B6D4]'
    },
    {
      id: 2,
      name: 'Analytics Pro',
      description: 'Blockchain data insights',
      icon: 'mynaui:chart-bar-solid',
      color: 'bg-gradient-to-br from-[#22C55E] to-[#3B82F6]',
      rating: 4.9,
      tag: 'Hot',
      tagColor: 'bg-[#F97316]'
    },
    {
      id: 3,
      name: 'NFT Creator',
      description: 'Mint and trade NFTs',
      icon: 'streamline-plump:paint-palette-solid',
      color: 'bg-gradient-to-br from-[#A855F7] to-[#EC4899]',
      rating: 4.7,
      tag: 'Trending',
      tagColor: 'bg-[#A855F7]'
    }
  ];

  const games = [
    {
      id: 1,
      name: 'Crypto Warriors',
      description: 'Epic Play-to-Earn',
      icon: 'lucide:rocket',
      color: 'bg-gradient-to-br from-[#3B82F6] to-[#A855F7]'
    },
    {
      id: 2,
      name: 'Meta Racing',
      description: 'Reality x VR Cars',
      icon: 'lucide:car',
      color: 'bg-gradient-to-br from-blue-500 to-cyan-500'
    },
    {
      id: 3,
      name: 'Farm Universe',
      description: 'Simulation x DeFi',
      icon: 'lucide:plane',
      color: 'bg-gradient-to-br from-green-500 to-emerald-500'
    },
    {
      id: 4,
      name: 'Galaxy Quest',
      description: 'Adventure x Metaverse',
      icon: 'lucide:sparkles',
      color: 'bg-gradient-to-br from-purple-500 to-pink-500'
    }
  ];

  const jobs = [
    {
      id: 1,
      title: 'Senior Blockchain Developer',
      company: 'Ethereum Foundation',
      location: 'Remote',
      salary: '$120k-180k',
      icon: '₿',
      color: 'bg-blue-600',
      badge: 'HIRING',
      badgeColor: 'bg-green-500',
      postedTime: '2 mins ago'
    },
    {
      id: 2,
      title: 'AI/ML Engineer',
      company: 'DeepAI',
      location: 'San Francisco',
      salary: '$150k-220k',
      icon: '🤖',
      color: 'bg-purple-600',
      badge: 'URGENT',
      badgeColor: 'bg-blue-500',
      postedTime: '1 week ago'
    }
  ];

  const learningResources = {
    coursera: [
      {
        id: 1,
        title: 'Blockchain Fundamentals',
        provider: 'University of Buffalo'
      },
      {
        id: 2,
        title: 'Machine Learning',
        provider: 'Stanford University'
      }
    ],
    udemy: [
      {
        id: 1,
        title: 'Smart Contract Development',
        provider: 'Complete Guide'
      },
      {
        id: 2,
        title: 'Web3 Development',
        provider: 'From Zero to Hero'
      }
    ]
  };

  return (
    <div className="text-white p-8">
      <div className="max-w-7xl mx-auto space-y-8">

        {/* Latest Dapps Section */}
        <section className="bg-[#0B0E2E]/40 backdrop-blur-md rounded-2xl p-6 border border-white/10 shadow-[0_0_30px_rgba(0,0,0,0.3)]">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <IconifyIcon icon="fa7-solid:rocket" className="w-6 h-6 text-cyan-400" />
              <h2 className="text-2xl font-bold">Latest Dapps</h2>
            </div>
            <button className="text-cyan-400 hover:text-cyan-300 text-sm font-medium">
              View All
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {dapps.map((dapp) => (
              <div
                key={dapp.id}
                className="bg-[#23305C] backdrop-blur-sm rounded-lg p-6 border border-gray-700/50 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/20"
              >
                <div className={`${dapp.color} w-12 h-12 rounded-xl flex items-center justify-center mb-4`}>
                  <IconifyIcon icon={dapp.icon} className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-base font-semibold mb-2">{dapp.name}</h3>
                <p className="text-gray-400 text-sm mb-4">{dapp.description}</p>
                <div className="flex items-center justify-between">
                  <span className={`${dapp.tagColor} px-3 py-1 rounded text-xs font-medium`}>
                    {dapp.tag}
                  </span>
                  <div className="flex items-center gap-1">
                    <IconifyIcon icon="material-symbols:star-rounded" className="w-4 h-4 text-yellow-400" />
                    <span className="text-sm font-medium">{dapp.rating}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Latest Games Section */}
        <section className="bg-[#0B0E2E]/40 backdrop-blur-md rounded-2xl p-6 border border-white/10 shadow-[0_0_30px_rgba(0,0,0,0.3)]">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <IconifyIcon icon="lucide:gamepad-2" className="w-6 h-6 text-cyan-400" />
              <h2 className="text-2xl font-bold">Latest Games</h2>
            </div>
            <button className="text-cyan-400 hover:text-cyan-300 text-sm font-medium">
              View All
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {games.map((game) => (
              <div
                key={game.id}
                className="group relative overflow-hidden rounded-lg bg-[#23305C] border border-[#2a3150] hover:border-cyan-500/50 hover:shadow-lg hover:shadow-cyan-500/20 transition-all duration-300"
              >
                {/* Gradient Image Section */}
                <div className={`${game.color} h-24 flex items-center justify-center rounded-lg mx-4 mt-3 mb-0`}>
                  <div className="relative">
                    {/* Dashed circle border around icon */}
                    <div className="w-6 h-8 flex items-center justify-center">
                      <IconifyIcon icon={game.icon} className="w-8 h-8 text-white" />
                    </div>
                  </div>
                </div>
                
                {/* Info Section */}
                <div className="bg-[#23305C] p-5 pt-3">
                  <h3 className="font-semibold text-white text-sm mb-1">{game.name}</h3>
                  <p className="text-gray-400 text-xs">{game.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Latest Jobs Section */}
        <section className="bg-[#0B0E2E]/40 backdrop-blur-md rounded-2xl p-6 border border-white/10 shadow-[0_0_30px_rgba(0,0,0,0.3)]">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <IconifyIcon icon="lucide:briefcase" className="w-6 h-6 text-cyan-400" />
              <h2 className="text-2xl font-bold">Latest Jobs</h2>
            </div>
            <button className="text-cyan-400 hover:text-cyan-300 text-sm font-medium">
              View All
            </button>
          </div>

          <div className="space-y-4">
            {jobs.map((job) => (
              <div
                key={job.id}
                className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700/50 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/20"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className={`${job.color} w-12 h-12 rounded-xl flex items-center justify-center text-2xl`}>
                      {job.icon}
                    </div>
                    <div>
                      <h3 className="text-lg font-bold mb-1">{job.title}</h3>
                      <p className="text-gray-400 text-sm">
                        {job.company} • {job.location} • {job.salary}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className={`${job.badgeColor} text-white px-4 py-2 rounded-lg text-xs font-bold`}>
                      {job.badge}
                    </span>
                    <span className="text-gray-400 text-xs">{job.postedTime}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Learning Resources Section */}
        <section className="bg-[#0B0E2E]/40 backdrop-blur-md rounded-2xl p-6 border border-white/10 shadow-[0_0_30px_rgba(0,0,0,0.3)]">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <IconifyIcon icon="lucide:book-open" className="w-6 h-6 text-cyan-400" />
              <h2 className="text-2xl font-bold">Learning Resources</h2>
            </div>
            <button className="text-cyan-400 hover:text-cyan-300 text-sm font-medium">
              View All
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Coursera */}
            <div>
              <h3 className="text-xl font-bold mb-4">Coursera</h3>
              <div className="space-y-3">
                {learningResources.coursera.map((course) => (
                  <div
                    key={course.id}
                    className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm rounded-xl p-4 border border-cyan-700/50 hover:border-cyan-500/70 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/20"
                  >
                    <h4 className="font-semibold mb-1">{course.title}</h4>
                    <p className="text-gray-400 text-sm">{course.provider}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Udemy */}
            <div>
              <h3 className="text-xl font-bold mb-4">Udemy</h3>
              <div className="space-y-3">
                {learningResources.udemy.map((course) => (
                  <div
                    key={course.id}
                    className="bg-gradient-to-br from-gray-800/50 to-gray-900/50 backdrop-blur-sm rounded-xl p-4 border border-cyan-700/50 hover:border-cyan-500/70 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/20"
                  >
                    <h4 className="font-semibold mb-1">{course.title}</h4>
                    <p className="text-gray-400 text-sm">{course.provider}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
};

export default DashboardPage;