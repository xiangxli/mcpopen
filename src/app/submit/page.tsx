"use client";

import { useState } from "react";
import { 
  Server, 
  Monitor, 
  Plus, 
  Check,
  Github,
  Globe,
  Zap
} from "lucide-react";
import Navigation from "@/components/Navigation";

export default function SubmitPage() {
  const [formData, setFormData] = useState({
    type: "",
    name: "",
    description: "",
    repositoryUrl: "",
    submitterName: "",
    tags: ""
  });

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Submitting:', formData);
    alert('MCP entry added successfully! It will be published immediately after validation.');
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Navigation />
      
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            Add MCP Entry
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Quick discovery and sharing of MCP servers and clients
          </p>
          <div className="mt-4 inline-flex items-center px-3 py-1 rounded-full text-sm bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200">
            <Zap className="w-4 h-4 mr-1" />
            Takes less than 1 minute
          </div>
        </div>

        {/* Simple Form */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Entry Type */}
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                What are you adding? *
              </label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => handleInputChange('type', 'server')}
                  className={`p-4 border-2 rounded-lg text-left transition-colors ${
                    formData.type === 'server'
                      ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-900/20'
                      : 'border-gray-300 dark:border-gray-600 hover:border-gray-400 dark:hover:border-gray-500'
                  }`}
                >
                  <div className="flex items-center">
                    <Server className="w-6 h-6 text-indigo-600 dark:text-indigo-400 mr-3" />
                    <div>
                      <h3 className="font-medium text-gray-900 dark:text-white">MCP Server</h3>
                      <p className="text-sm text-gray-500 dark:text-gray-400">Backend service</p>
                    </div>
                  </div>
                </button>
                
                <button
                  type="button"
                  onClick={() => handleInputChange('type', 'client')}
                  className={`p-4 border-2 rounded-lg text-left transition-colors ${
                    formData.type === 'client'
                      ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-900/20'
                      : 'border-gray-300 dark:border-gray-600 hover:border-gray-400 dark:hover:border-gray-500'
                  }`}
                >
                  <div className="flex items-center">
                    <Monitor className="w-6 h-6 text-indigo-600 dark:text-indigo-400 mr-3" />
                    <div>
                      <h3 className="font-medium text-gray-900 dark:text-white">MCP Client</h3>
                      <p className="text-sm text-gray-500 dark:text-gray-400">Application</p>
                    </div>
                  </div>
                </button>
              </div>
            </div>

            {/* Basic Information */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Name *
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                  placeholder="e.g., Database Connector"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Repository URL *
                </label>
                <input
                  type="url"
                  value={formData.repositoryUrl}
                  onChange={(e) => handleInputChange('repositoryUrl', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                  placeholder="https://github.com/username/repo"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Description *
              </label>
              <textarea
                value={formData.description}
                onChange={(e) => handleInputChange('description', e.target.value)}
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                placeholder="Brief description of what this MCP entry does..."
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Tags (optional)
              </label>
              <input
                type="text"
                value={formData.tags}
                onChange={(e) => handleInputChange('tags', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                placeholder="database, python, api (comma separated)"
              />
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                Help others discover this entry
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Your name (optional)
              </label>
              <input
                type="text"
                value={formData.submitterName}
                onChange={(e) => handleInputChange('submitterName', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                placeholder="Your name for credit"
              />
            </div>

            {/* Submit Button */}
            <div className="pt-4">
              <button
                type="submit"
                className="w-full flex items-center justify-center px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-colors"
              >
                <Plus className="w-5 h-5 mr-2" />
                Add MCP Entry
              </button>
            </div>

            {/* Info Box */}
            <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-4">
              <div className="flex">
                <Check className="w-5 h-5 text-green-400 mr-3 mt-0.5" />
                <div>
                  <h4 className="text-sm font-medium text-green-800 dark:text-green-200">
                    Automatic Processing
                  </h4>
                  <p className="text-sm text-green-700 dark:text-green-300 mt-1">
                    Your entry will be validated and published immediately. 
                    We'll auto-detect license, language, and other details from the repository.
                  </p>
                </div>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
