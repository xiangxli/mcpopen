import { Users, Target, Heart, Code, Globe, Shield, Zap } from "lucide-react";
import Navigation from "@/components/Navigation";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Navigation />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-6">
            About MCP Discovery Center
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            The central hub for discovering, exploring, and managing Model Context Protocol servers and clients. 
            We're building the future of AI integration, one connection at a time.
          </p>
        </div>

        {/* Mission Section */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8 mb-16">
          <div className="flex items-center mb-6">
            <Target className="w-8 h-8 text-indigo-600 dark:text-indigo-400 mr-3" />
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Our Mission</h2>
          </div>
          <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
            To accelerate the adoption of Model Context Protocol by providing a centralized, community-driven platform 
            where developers, organizations, and users can discover, evaluate, and integrate MCP solutions. We believe 
            that seamless AI integration should be accessible to everyone, and we're committed to making that vision a reality.
          </p>
        </div>

        {/* Values Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-12">
            Our Values
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
              <div className="flex items-center mb-4">
                <Heart className="w-6 h-6 text-red-500 mr-3" />
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Community First</h3>
              </div>
              <p className="text-gray-600 dark:text-gray-300">
                We prioritize community needs and feedback in every decision we make, ensuring our platform serves 
                the people who use it.
              </p>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
              <div className="flex items-center mb-4">
                <Code className="w-6 h-6 text-blue-500 mr-3" />
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Open Source</h3>
              </div>
              <p className="text-gray-600 dark:text-gray-300">
                We believe in transparency and collaboration. Our platform is open source, and we encourage 
                contributions from developers worldwide.
              </p>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
              <div className="flex items-center mb-4">
                <Shield className="w-6 h-6 text-green-500 mr-3" />
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Quality & Security</h3>
              </div>
              <p className="text-gray-600 dark:text-gray-300">
                We maintain high standards for security and quality, ensuring that every MCP implementation 
                meets our rigorous standards.
              </p>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
              <div className="flex items-center mb-4">
                <Zap className="w-6 h-6 text-yellow-500 mr-3" />
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Innovation</h3>
              </div>
              <p className="text-gray-600 dark:text-gray-300">
                We continuously innovate to provide cutting-edge features and tools that push the boundaries 
                of what's possible with MCP.
              </p>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
              <div className="flex items-center mb-4">
                <Globe className="w-6 h-6 text-purple-500 mr-3" />
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Accessibility</h3>
              </div>
              <p className="text-gray-600 dark:text-gray-300">
                We strive to make MCP technology accessible to developers of all skill levels and backgrounds, 
                regardless of their experience.
              </p>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700">
              <div className="flex items-center mb-4">
                <Users className="w-6 h-6 text-indigo-500 mr-3" />
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Collaboration</h3>
              </div>
              <p className="text-gray-600 dark:text-gray-300">
                We foster collaboration between developers, organizations, and users to build a stronger, 
                more connected MCP ecosystem.
              </p>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl p-8 mb-16">
          <h2 className="text-3xl font-bold text-center text-white mb-12">
            Platform Impact
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-white mb-2">150+</div>
              <div className="text-indigo-200">MCP Servers</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-white mb-2">45+</div>
              <div className="text-indigo-200">MCP Clients</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-white mb-2">2.5K+</div>
              <div className="text-indigo-200">Active Users</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-white mb-2">50K+</div>
              <div className="text-indigo-200">Downloads</div>
            </div>
          </div>
        </div>

        {/* Team Section */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-12">
            Our Team
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700 text-center">
              <div className="w-20 h-20 bg-indigo-100 dark:bg-indigo-900 rounded-full mx-auto mb-4 flex items-center justify-center">
                <Users className="w-10 h-10 text-indigo-600 dark:text-indigo-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Core Team</h3>
              <p className="text-gray-600 dark:text-gray-300">
                A dedicated group of developers, designers, and community managers working to build the best 
                MCP discovery platform.
              </p>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700 text-center">
              <div className="w-20 h-20 bg-green-100 dark:bg-green-900 rounded-full mx-auto mb-4 flex items-center justify-center">
                <Code className="w-10 h-10 text-green-600 dark:text-green-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Contributors</h3>
              <p className="text-gray-600 dark:text-gray-300">
                Open source contributors from around the world who help improve the platform and add new features.
              </p>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-lg p-6 shadow-sm border border-gray-200 dark:border-gray-700 text-center">
              <div className="w-20 h-20 bg-purple-100 dark:bg-purple-900 rounded-full mx-auto mb-4 flex items-center justify-center">
                <Heart className="w-10 h-10 text-purple-600 dark:text-purple-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Community</h3>
              <p className="text-gray-600 dark:text-gray-300">
                The vibrant community of MCP developers and users who provide feedback, suggestions, and support.
              </p>
            </div>
          </div>
        </div>

        {/* Contact Section */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 text-center">
            Get in Touch
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Contact Information</h3>
              <div className="space-y-3">
                <p className="text-gray-600 dark:text-gray-300">
                  <strong>Email:</strong> hello@mcpdiscovery.com
                </p>
                <p className="text-gray-600 dark:text-gray-300">
                  <strong>GitHub:</strong> github.com/mcpdiscovery
                </p>
                <p className="text-gray-600 dark:text-gray-300">
                  <strong>Discord:</strong> discord.gg/mcpdiscovery
                </p>
                <p className="text-gray-600 dark:text-gray-300">
                  <strong>Twitter:</strong> @mcpdiscovery
                </p>
              </div>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Support</h3>
              <p className="text-gray-600 dark:text-gray-300 mb-4">
                Need help or have questions? We're here to help you get the most out of the MCP Discovery Center.
              </p>
              <div className="space-y-2">
                <a href="/submit" className="block text-indigo-600 dark:text-indigo-400 hover:underline">
                  Submit MCP Entry
                </a>
                <a href="/docs" className="block text-indigo-600 dark:text-indigo-400 hover:underline">
                  Documentation
                </a>
                <a href="/servers" className="block text-indigo-600 dark:text-indigo-400 hover:underline">
                  Browse Servers
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
