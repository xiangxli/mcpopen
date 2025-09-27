import Link from "next/link";
import { 
  Star, 
  Download, 
  ExternalLink, 
  Monitor, 
  Smartphone, 
  Laptop, 
  Globe, 
  Zap,
  MessageSquare, 
  Calendar,
  User,
  Github,
  Shield,
  ChevronRight,
  Copy,
  Check,
  Play,
  Settings
} from "lucide-react";
import Navigation from "@/components/Navigation";

interface ClientDetailPageProps {
  params: {
    id: string;
  };
}

export default function ClientDetailPage({ params }: ClientDetailPageProps) {
  // Mock data - in real app, this would come from API/database
  const client = {
    id: params.id,
    name: "MCP Studio",
    version: "1.4.2",
    description: "Visual development environment for building and testing MCP integrations with drag-and-drop interface and real-time debugging capabilities.",
    developer: {
      name: "Sarah Chen",
      organization: "DevTools Inc.",
      github: "sarahchen",
      email: "sarah@devtools.com"
    },
    platforms: [
      { platform: "Desktop", downloadUrl: "https://downloads.devtools.com/mcp-studio", systemRequirements: "Windows 10+, macOS 10.15+, Linux" },
      { platform: "Web", downloadUrl: "https://studio.mcpdiscovery.com", systemRequirements: "Modern browser with WebAssembly support" }
    ],
    features: [
      { name: "Visual Interface", description: "Drag-and-drop interface for building MCP connections" },
      { name: "Real-time Debugging", description: "Live debugging and monitoring of MCP server interactions" },
      { name: "Code Generation", description: "Automatic code generation for MCP integrations" },
      { name: "Testing Suite", description: "Built-in testing tools for MCP server validation" }
    ],
    supportedServers: [
      { serverId: "database-connector", name: "Database Connector", compatibilityLevel: "Full" },
      { serverId: "file-system-manager", name: "File System Manager", compatibilityLevel: "Full" },
      { serverId: "web-scraper", name: "Web Scraper", compatibilityLevel: "Partial" }
    ],
    uiScreenshots: [
      { url: "/screenshots/mcp-studio-main.png", caption: "Main interface with project overview" },
      { url: "/screenshots/mcp-studio-debug.png", caption: "Debugging panel with real-time monitoring" },
      { url: "/screenshots/mcp-studio-visual.png", caption: "Visual connection builder" }
    ],
    integrationGuides: [
      { title: "Getting Started with MCP Studio", url: "https://docs.devtools.com/getting-started", difficulty: "beginner" },
      { title: "Advanced Debugging Techniques", url: "https://docs.devtools.com/advanced-debugging", difficulty: "intermediate" },
      { title: "Custom Server Integration", url: "https://docs.devtools.com/custom-servers", difficulty: "advanced" }
    ],
    metrics: {
      downloads: 5200,
      rating: 4.9,
      reviewCount: 89,
      lastActivity: "2024-01-14"
    },
    status: "active",
    tags: ["visual", "debugging", "desktop", "web", "development"],
    createdAt: "2023-08-20",
    updatedAt: "2024-01-14"
  };

  const reviews = [
    {
      id: 1,
      user: "Alex Rodriguez",
      rating: 5,
      title: "Game-changing development tool",
      content: "MCP Studio has completely transformed how we build MCP integrations. The visual interface makes complex connections intuitive, and the debugging tools are incredibly powerful.",
      date: "2024-01-12",
      helpful: 18,
      platform: "Desktop"
    },
    {
      id: 2,
      user: "Maria Garcia",
      rating: 5,
      title: "Perfect for both beginners and experts",
      content: "As someone new to MCP, this tool made learning so much easier. The guided tutorials and visual interface helped me understand concepts that would have taken weeks to grasp otherwise.",
      date: "2024-01-10",
      helpful: 14,
      platform: "Web"
    },
    {
      id: 3,
      user: "David Kim",
      rating: 4,
      title: "Excellent tool with room for improvement",
      content: "The core functionality is solid and the interface is clean. Would love to see more customization options and better performance with large projects.",
      date: "2024-01-08",
      helpful: 9,
      platform: "Desktop"
    }
  ];

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner': return 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200';
      case 'intermediate': return 'bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200';
      case 'advanced': return 'bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200';
      default: return 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200';
    }
  };

  const getCompatibilityColor = (level: string) => {
    switch (level) {
      case 'Full': return 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200';
      case 'Partial': return 'bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200';
      case 'Limited': return 'bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200';
      default: return 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Navigation />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center space-x-2 text-sm text-gray-500 dark:text-gray-400 mb-6">
          <Link href="/" className="hover:text-indigo-600 dark:hover:text-indigo-400">Home</Link>
          <ChevronRight className="w-4 h-4" />
          <Link href="/clients" className="hover:text-indigo-600 dark:hover:text-indigo-400">Clients</Link>
          <ChevronRight className="w-4 h-4" />
          <span className="text-gray-900 dark:text-white">{client.name}</span>
        </nav>

        {/* Header Section */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-8 mb-8">
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between">
            <div className="flex-1">
              <div className="flex items-center mb-4">
                <div className="w-16 h-16 bg-indigo-100 dark:bg-indigo-900 rounded-lg flex items-center justify-center mr-4">
                  <Monitor className="w-8 h-8 text-indigo-600 dark:text-indigo-400" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 dark:text-white">{client.name}</h1>
                  <p className="text-lg text-gray-500 dark:text-gray-400">v{client.version}</p>
                </div>
              </div>
              
              <p className="text-gray-600 dark:text-gray-300 mb-6 text-lg leading-relaxed">
                {client.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-6">
                {client.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 bg-indigo-100 dark:bg-indigo-900 text-indigo-800 dark:text-indigo-200 text-sm rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex items-center space-x-6 text-sm text-gray-500 dark:text-gray-400">
                <div className="flex items-center">
                  <Star className="w-4 h-4 text-yellow-400 fill-current mr-1" />
                  <span className="font-medium text-gray-900 dark:text-white">{client.metrics.rating}</span>
                  <span className="ml-1">({client.metrics.reviewCount} reviews)</span>
                </div>
                <div>{client.metrics.downloads.toLocaleString()} downloads</div>
                <div>Updated {new Date(client.updatedAt).toLocaleDateString()}</div>
              </div>
            </div>

            <div className="mt-6 lg:mt-0 lg:ml-8">
              <div className="flex flex-col space-y-3">
                <button className="flex items-center justify-center px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors">
                  <Download className="w-5 h-5 mr-2" />
                  Download
                </button>
                <a
                  href={client.platforms[0].downloadUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center px-6 py-3 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                >
                  <ExternalLink className="w-5 h-5 mr-2" />
                  Try Online
                </a>
                <a
                  href={`https://github.com/${client.developer.github}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center px-6 py-3 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                >
                  <Github className="w-5 h-5 mr-2" />
                  View Source
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
          <div className="border-b border-gray-200 dark:border-gray-700">
            <nav className="flex space-x-8 px-8">
              <button className="py-4 px-1 border-b-2 border-indigo-500 text-indigo-600 dark:text-indigo-400 font-medium text-sm">
                Overview
              </button>
              <button className="py-4 px-1 border-b-2 border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 font-medium text-sm">
                Features
              </button>
              <button className="py-4 px-1 border-b-2 border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 font-medium text-sm">
                Screenshots
              </button>
              <button className="py-4 px-1 border-b-2 border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 font-medium text-sm">
                Reviews
              </button>
            </nav>
          </div>

          <div className="p-8">
            {/* Overview Tab Content */}
            <div className="space-y-8">
              {/* Developer Information */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Developer Information</h3>
                <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                  <div className="flex items-center mb-2">
                    <User className="w-5 h-5 text-gray-400 mr-2" />
                    <span className="font-medium text-gray-900 dark:text-white">{client.developer.name}</span>
                  </div>
                  <div className="flex items-center mb-2">
                    <Globe className="w-5 h-5 text-gray-400 mr-2" />
                    <span className="text-gray-600 dark:text-gray-300">{client.developer.organization}</span>
                  </div>
                  <div className="flex items-center">
                    <Github className="w-5 h-5 text-gray-400 mr-2" />
                    <a
                      href={`https://github.com/${client.developer.github}`}
                      className="text-indigo-600 dark:text-indigo-400 hover:underline"
                    >
                      @{client.developer.github}
                    </a>
                  </div>
                </div>
              </div>

              {/* Platform Support */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Platform Support</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {client.platforms.map((platform, index) => (
                    <div key={index} className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                      <div className="flex items-center mb-2">
                        {platform.platform === 'Desktop' && <Laptop className="w-5 h-5 text-indigo-600 dark:text-indigo-400 mr-2" />}
                        {platform.platform === 'Web' && <Globe className="w-5 h-5 text-green-600 dark:text-green-400 mr-2" />}
                        {platform.platform === 'Mobile' && <Smartphone className="w-5 h-5 text-purple-600 dark:text-purple-400 mr-2" />}
                        <h4 className="font-medium text-gray-900 dark:text-white">{platform.platform}</h4>
                      </div>
                      <p className="text-sm text-gray-600 dark:text-gray-300 mb-3">{platform.systemRequirements}</p>
                      <a
                        href={platform.downloadUrl}
                        className="inline-flex items-center text-indigo-600 dark:text-indigo-400 hover:underline text-sm"
                      >
                        <Download className="w-4 h-4 mr-1" />
                        Download
                      </a>
                    </div>
                  ))}
                </div>
              </div>

              {/* Supported Servers */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Supported MCP Servers</h3>
                <div className="space-y-3">
                  {client.supportedServers.map((server, index) => (
                    <div key={index} className="flex items-center justify-between bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                      <div className="flex items-center">
                        <Server className="w-5 h-5 text-gray-400 mr-3" />
                        <div>
                          <h4 className="font-medium text-gray-900 dark:text-white">{server.name}</h4>
                          <p className="text-sm text-gray-600 dark:text-gray-300">Server ID: {server.serverId}</p>
                        </div>
                      </div>
                      <span className={`px-2 py-1 text-xs rounded-full ${getCompatibilityColor(server.compatibilityLevel)}`}>
                        {server.compatibilityLevel}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Integration Guides */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Integration Guides</h3>
                <div className="space-y-3">
                  {client.integrationGuides.map((guide, index) => (
                    <div key={index} className="flex items-center justify-between bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                      <div className="flex items-center">
                        <FileText className="w-5 h-5 text-gray-400 mr-3" />
                        <div>
                          <h4 className="font-medium text-gray-900 dark:text-white">{guide.title}</h4>
                          <p className="text-sm text-gray-600 dark:text-gray-300">Difficulty: {guide.difficulty}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className={`px-2 py-1 text-xs rounded-full ${getDifficultyColor(guide.difficulty)}`}>
                          {guide.difficulty}
                        </span>
                        <a
                          href={guide.url}
                          className="text-indigo-600 dark:text-indigo-400 hover:underline"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Recent Reviews */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Recent Reviews</h3>
                <div className="space-y-4">
                  {reviews.map((review) => (
                    <div key={review.id} className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center">
                          <span className="font-medium text-gray-900 dark:text-white mr-2">{review.user}</span>
                          <div className="flex items-center">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className={`w-4 h-4 ${
                                  i < review.rating
                                    ? "text-yellow-400 fill-current"
                                    : "text-gray-300 dark:text-gray-600"
                                }`}
                              />
                            ))}
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <span className="text-xs text-gray-500 dark:text-gray-400">{review.platform}</span>
                          <span className="text-sm text-gray-500 dark:text-gray-400">{review.date}</span>
                        </div>
                      </div>
                      <h4 className="font-medium text-gray-900 dark:text-white mb-1">{review.title}</h4>
                      <p className="text-gray-600 dark:text-gray-300 text-sm mb-2">{review.content}</p>
                      <div className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                        <span>Helpful ({review.helpful})</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
