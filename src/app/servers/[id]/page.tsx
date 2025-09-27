import Link from "next/link";
import { 
  Star, 
  Download, 
  ExternalLink, 
  Code, 
  Database, 
  FileText, 
  MessageSquare, 
  Calendar,
  User,
  Github,
  Globe,
  Shield,
  Zap,
  ChevronRight,
  Copy,
  Check
} from "lucide-react";
import Navigation from "@/components/Navigation";

interface ServerDetailPageProps {
  params: {
    id: string;
  };
}

export default function ServerDetailPage({ params }: ServerDetailPageProps) {
  // Mock data - in real app, this would come from API/database
  const server = {
    id: params.id,
    name: "Database Connector",
    version: "2.1.0",
    description: "Universal database connector supporting PostgreSQL, MySQL, MongoDB, and SQLite with advanced query capabilities and connection pooling.",
    developer: {
      name: "John Smith",
      organization: "DataFlow Inc.",
      github: "johnsmith",
      email: "john@dataflow.com"
    },
    repository: {
      url: "https://github.com/dataflow/database-connector",
      license: "MIT",
      language: "Python",
      stars: 1250,
      lastUpdated: "2024-01-15"
    },
    capabilities: [
      { name: "Query Execution", description: "Execute SQL queries across multiple database types" },
      { name: "Connection Pooling", description: "Efficient connection management for high-performance applications" },
      { name: "Schema Introspection", description: "Automatically discover and map database schemas" },
      { name: "Transaction Support", description: "Full ACID transaction support with rollback capabilities" }
    ],
    compatibility: {
      mcpVersions: ["1.0", "1.1", "1.2"],
      platforms: ["Linux", "macOS", "Windows"],
      dependencies: ["psycopg2", "pymongo", "sqlalchemy"]
    },
    installation: {
      packageManager: "pip",
      installCommand: "pip install mcp-database-connector",
      dockerImage: "dataflow/mcp-database-connector:latest"
    },
    documentation: {
      apiDocs: "https://docs.dataflow.com/database-connector",
      examples: "https://github.com/dataflow/database-connector/tree/main/examples",
      tutorials: "https://learn.dataflow.com/mcp-database-connector"
    },
    metrics: {
      downloads: 2500,
      rating: 4.8,
      reviewCount: 156,
      lastActivity: "2024-01-15"
    },
    status: "active",
    tags: ["database", "sql", "python", "postgresql", "mysql", "mongodb"],
    createdAt: "2023-06-15",
    updatedAt: "2024-01-15"
  };

  const reviews = [
    {
      id: 1,
      user: "Alice Johnson",
      rating: 5,
      title: "Excellent database connector",
      content: "This connector has been a game-changer for our application. The connection pooling works flawlessly and the multi-database support is exactly what we needed.",
      date: "2024-01-10",
      helpful: 12
    },
    {
      id: 2,
      user: "Bob Wilson",
      rating: 4,
      title: "Great tool with minor issues",
      content: "Overall very solid. The documentation could be better, but the code is clean and well-structured. Would recommend for most use cases.",
      date: "2024-01-08",
      helpful: 8
    },
    {
      id: 3,
      user: "Carol Davis",
      rating: 5,
      title: "Perfect for our microservices",
      content: "We've been using this across 15+ microservices and it's been rock solid. The transaction support is particularly well implemented.",
      date: "2024-01-05",
      helpful: 15
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Navigation />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center space-x-2 text-sm text-gray-500 dark:text-gray-400 mb-6">
          <Link href="/" className="hover:text-indigo-600 dark:hover:text-indigo-400">Home</Link>
          <ChevronRight className="w-4 h-4" />
          <Link href="/servers" className="hover:text-indigo-600 dark:hover:text-indigo-400">Servers</Link>
          <ChevronRight className="w-4 h-4" />
          <span className="text-gray-900 dark:text-white">{server.name}</span>
        </nav>

        {/* Header Section */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-8 mb-8">
          <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between">
            <div className="flex-1">
              <div className="flex items-center mb-4">
                <div className="w-16 h-16 bg-indigo-100 dark:bg-indigo-900 rounded-lg flex items-center justify-center mr-4">
                  <Database className="w-8 h-8 text-indigo-600 dark:text-indigo-400" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-gray-900 dark:text-white">{server.name}</h1>
                  <p className="text-lg text-gray-500 dark:text-gray-400">v{server.version}</p>
                </div>
              </div>
              
              <p className="text-gray-600 dark:text-gray-300 mb-6 text-lg leading-relaxed">
                {server.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-6">
                {server.tags.map((tag) => (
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
                  <span className="font-medium text-gray-900 dark:text-white">{server.metrics.rating}</span>
                  <span className="ml-1">({server.metrics.reviewCount} reviews)</span>
                </div>
                <div>{server.metrics.downloads.toLocaleString()} downloads</div>
                <div>Updated {new Date(server.updatedAt).toLocaleDateString()}</div>
              </div>
            </div>

            <div className="mt-6 lg:mt-0 lg:ml-8">
              <div className="flex flex-col space-y-3">
                <button className="flex items-center justify-center px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors">
                  <Download className="w-5 h-5 mr-2" />
                  Install
                </button>
                <a
                  href={server.repository.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center px-6 py-3 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                >
                  <Github className="w-5 h-5 mr-2" />
                  View Source
                </a>
                <a
                  href={server.documentation.apiDocs}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center px-6 py-3 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                >
                  <FileText className="w-5 h-5 mr-2" />
                  Documentation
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
                Installation
              </button>
              <button className="py-4 px-1 border-b-2 border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 font-medium text-sm">
                API Documentation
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
                    <span className="font-medium text-gray-900 dark:text-white">{server.developer.name}</span>
                  </div>
                  <div className="flex items-center mb-2">
                    <Globe className="w-5 h-5 text-gray-400 mr-2" />
                    <span className="text-gray-600 dark:text-gray-300">{server.developer.organization}</span>
                  </div>
                  <div className="flex items-center">
                    <Github className="w-5 h-5 text-gray-400 mr-2" />
                    <a
                      href={`https://github.com/${server.developer.github}`}
                      className="text-indigo-600 dark:text-indigo-400 hover:underline"
                    >
                      @{server.developer.github}
                    </a>
                  </div>
                </div>
              </div>

              {/* Capabilities */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Capabilities</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {server.capabilities.map((capability, index) => (
                    <div key={index} className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                      <h4 className="font-medium text-gray-900 dark:text-white mb-2">{capability.name}</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-300">{capability.description}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Compatibility */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Compatibility</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <h4 className="font-medium text-gray-900 dark:text-white mb-2">MCP Versions</h4>
                    <div className="flex flex-wrap gap-2">
                      {server.compatibility.mcpVersions.map((version) => (
                        <span key={version} className="px-2 py-1 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 text-sm rounded">
                          {version}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900 dark:text-white mb-2">Platforms</h4>
                    <div className="flex flex-wrap gap-2">
                      {server.compatibility.platforms.map((platform) => (
                        <span key={platform} className="px-2 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-sm rounded">
                          {platform}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900 dark:text-white mb-2">Dependencies</h4>
                    <div className="flex flex-wrap gap-2">
                      {server.compatibility.dependencies.map((dep) => (
                        <span key={dep} className="px-2 py-1 bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200 text-sm rounded">
                          {dep}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Install */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Quick Install</h3>
                <div className="bg-gray-900 dark:bg-gray-800 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm text-gray-400">Terminal</span>
                    <button className="flex items-center text-gray-400 hover:text-white">
                      <Copy className="w-4 h-4 mr-1" />
                      Copy
                    </button>
                  </div>
                  <code className="text-green-400 font-mono text-sm">{server.installation.installCommand}</code>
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
                        <span className="text-sm text-gray-500 dark:text-gray-400">{review.date}</span>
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
