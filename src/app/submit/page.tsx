"use client";

import { useState } from "react";
import { 
  Upload, 
  FileText, 
  Code, 
  Database, 
  Monitor, 
  Server, 
  Plus, 
  Check,
  AlertCircle,
  Github,
  Globe,
  Mail
} from "lucide-react";
import Navigation from "@/components/Navigation";

export default function SubmitPage() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    type: "",
    name: "",
    description: "",
    version: "",
    developer: {
      name: "",
      email: "",
      organization: "",
      github: ""
    },
    repository: {
      url: "",
      license: "",
      language: ""
    },
    capabilities: [],
    tags: [],
    documentation: {
      apiDocs: "",
      examples: "",
      tutorials: ""
    }
  });

  const handleInputChange = (field: string, value: any) => {
    if (field.includes('.')) {
      const [parent, child] = field.split('.');
      setFormData(prev => ({
        ...prev,
        [parent]: {
          ...prev[parent as keyof typeof prev],
          [child]: value
        }
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [field]: value
      }));
    }
  };

  const steps = [
    { id: 1, name: "Type & Basic Info", icon: FileText },
    { id: 2, name: "Details & Capabilities", icon: Code },
    { id: 3, name: "Documentation", icon: Database },
    { id: 4, name: "Review & Submit", icon: Check }
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Navigation />
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
            Add MCP Entry
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Discover and share MCP servers and clients with the community
          </p>
        </div>

        {/* Progress Steps */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            {steps.map((stepItem, index) => {
              const Icon = stepItem.icon;
              const isActive = step === stepItem.id;
              const isCompleted = step > stepItem.id;
              
              return (
                <div key={stepItem.id} className="flex items-center">
                  <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 ${
                    isCompleted 
                      ? 'bg-indigo-600 border-indigo-600 text-white' 
                      : isActive 
                        ? 'border-indigo-600 text-indigo-600' 
                        : 'border-gray-300 dark:border-gray-600 text-gray-400 dark:text-gray-500'
                  }`}>
                    {isCompleted ? (
                      <Check className="w-5 h-5" />
                    ) : (
                      <Icon className="w-5 h-5" />
                    )}
                  </div>
                  <div className="ml-3">
                    <p className={`text-sm font-medium ${
                      isActive ? 'text-indigo-600 dark:text-indigo-400' : 'text-gray-500 dark:text-gray-400'
                    }`}>
                      {stepItem.name}
                    </p>
                  </div>
                  {index < steps.length - 1 && (
                    <div className={`hidden sm:block w-24 h-0.5 mx-4 ${
                      isCompleted ? 'bg-indigo-600' : 'bg-gray-300 dark:bg-gray-600'
                    }`} />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Form Content */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-8">
          {step === 1 && (
            <div className="space-y-6">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">
                Type & Basic Information
              </h2>
              
              {/* Entry Type */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                  What are you adding? *
                </label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <button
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
                        <p className="text-sm text-gray-500 dark:text-gray-400">Backend service that provides capabilities</p>
                      </div>
                    </div>
                  </button>
                  
                  <button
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
                        <p className="text-sm text-gray-500 dark:text-gray-400">Application that connects to MCP servers</p>
                      </div>
                    </div>
                  </button>
                </div>
              </div>

              {/* Basic Information */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Version *
                  </label>
                  <input
                    type="text"
                    value={formData.version}
                    onChange={(e) => handleInputChange('version', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                    placeholder="e.g., 1.0.0"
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
                  rows={4}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                  placeholder="Describe what your MCP entry does and its key features..."
                />
              </div>

              {/* Submitter Information */}
              <div>
                <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Your Information (Optional)</h3>
                <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
                  This information helps us credit you for discovering and adding this MCP entry to our registry.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Your Name
                    </label>
                    <input
                      type="text"
                      value={formData.developer.name}
                      onChange={(e) => handleInputChange('developer.name', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                      placeholder="Your name (optional)"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Email
                    </label>
                    <input
                      type="email"
                      value={formData.developer.email}
                      onChange={(e) => handleInputChange('developer.email', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                      placeholder="your@email.com (optional)"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Organization
                    </label>
                    <input
                      type="text"
                      value={formData.developer.organization}
                      onChange={(e) => handleInputChange('developer.organization', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                      placeholder="Your organization (optional)"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      GitHub Username
                    </label>
                    <input
                      type="text"
                      value={formData.developer.github}
                      onChange={(e) => handleInputChange('developer.github', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                      placeholder="your-github-username (optional)"
                    />
                  </div>
                </div>
              </div>

              {/* Repository Information */}
              <div>
                <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">MCP Entry Information</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Repository URL *
                    </label>
                    <input
                      type="url"
                      value={formData.repository.url}
                      onChange={(e) => handleInputChange('repository.url', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                      placeholder="https://github.com/username/mcp-server"
                    />
                    <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                      Link to the MCP server or client repository
                    </p>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      License
                    </label>
                    <select
                      value={formData.repository.license}
                      onChange={(e) => handleInputChange('repository.license', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                    >
                      <option value="">Auto-detect</option>
                      <option value="MIT">MIT</option>
                      <option value="Apache-2.0">Apache 2.0</option>
                      <option value="GPL-3.0">GPL 3.0</option>
                      <option value="BSD-3-Clause">BSD 3-Clause</option>
                      <option value="ISC">ISC</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Primary Language
                    </label>
                    <select
                      value={formData.repository.language}
                      onChange={(e) => handleInputChange('repository.language', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                    >
                      <option value="">Auto-detect</option>
                      <option value="Python">Python</option>
                      <option value="TypeScript">TypeScript</option>
                      <option value="JavaScript">JavaScript</option>
                      <option value="Go">Go</option>
                      <option value="Rust">Rust</option>
                      <option value="Java">Java</option>
                      <option value="C#">C#</option>
                      <option value="C++">C++</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">
                Details & Capabilities
              </h2>
              
              {/* Capabilities */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                  Capabilities
                </label>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
                  Describe the main capabilities your MCP entry provides
                </p>
                <div className="space-y-3">
                  {formData.capabilities.map((capability, index) => (
                    <div key={index} className="flex space-x-3">
                      <input
                        type="text"
                        value={capability}
                        onChange={(e) => {
                          const newCapabilities = [...formData.capabilities];
                          newCapabilities[index] = e.target.value;
                          handleInputChange('capabilities', newCapabilities);
                        }}
                        className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                        placeholder="e.g., Database Query Execution"
                      />
                      <button
                        onClick={() => {
                          const newCapabilities = formData.capabilities.filter((_, i) => i !== index);
                          handleInputChange('capabilities', newCapabilities);
                        }}
                        className="px-3 py-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg"
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                  <button
                    onClick={() => {
                      const newCapabilities = [...formData.capabilities, ''];
                      handleInputChange('capabilities', newCapabilities);
                    }}
                    className="flex items-center text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300"
                  >
                    <Plus className="w-4 h-4 mr-1" />
                    Add Capability
                  </button>
                </div>
              </div>

              {/* Tags */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                  Tags
                </label>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
                  Add relevant tags to help users discover your entry
                </p>
                <div className="flex flex-wrap gap-2 mb-3">
                  {formData.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="inline-flex items-center px-3 py-1 bg-indigo-100 dark:bg-indigo-900 text-indigo-800 dark:text-indigo-200 text-sm rounded-full"
                    >
                      {tag}
                      <button
                        onClick={() => {
                          const newTags = formData.tags.filter((_, i) => i !== index);
                          handleInputChange('tags', newTags);
                        }}
                        className="ml-2 text-indigo-600 dark:text-indigo-400 hover:text-indigo-800 dark:hover:text-indigo-200"
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
                <div className="flex space-x-2">
                  <input
                    type="text"
                    placeholder="Add a tag..."
                    className="flex-1 px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                    onKeyPress={(e) => {
                      if (e.key === 'Enter') {
                        const value = e.currentTarget.value.trim();
                        if (value && !formData.tags.includes(value)) {
                          handleInputChange('tags', [...formData.tags, value]);
                          e.currentTarget.value = '';
                        }
                      }
                    }}
                  />
                  <button
                    onClick={(e) => {
                      const input = e.currentTarget.previousElementSibling as HTMLInputElement;
                      const value = input.value.trim();
                      if (value && !formData.tags.includes(value)) {
                        handleInputChange('tags', [...formData.tags, value]);
                        input.value = '';
                      }
                    }}
                    className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
                  >
                    Add
                  </button>
                </div>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">
                Documentation
              </h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    API Documentation URL
                  </label>
                  <input
                    type="url"
                    value={formData.documentation.apiDocs}
                    onChange={(e) => handleInputChange('documentation.apiDocs', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                    placeholder="https://docs.example.com/api"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Examples Repository URL
                  </label>
                  <input
                    type="url"
                    value={formData.documentation.examples}
                    onChange={(e) => handleInputChange('documentation.examples', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                    placeholder="https://github.com/username/examples"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Tutorials/Guides URL
                  </label>
                  <input
                    type="url"
                    value={formData.documentation.tutorials}
                    onChange={(e) => handleInputChange('documentation.tutorials', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                    placeholder="https://learn.example.com/tutorials"
                  />
                </div>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-6">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">
                Review & Submit
              </h2>
              
              <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-6">
                <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-4">Submission Summary</h3>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-300">Type:</span>
                    <span className="text-gray-900 dark:text-white capitalize">{formData.type}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-300">Name:</span>
                    <span className="text-gray-900 dark:text-white">{formData.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-300">Version:</span>
                    <span className="text-gray-900 dark:text-white">{formData.version}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-300">Developer:</span>
                    <span className="text-gray-900 dark:text-white">{formData.developer.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-300">Language:</span>
                    <span className="text-gray-900 dark:text-white">{formData.repository.language}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600 dark:text-gray-300">License:</span>
                    <span className="text-gray-900 dark:text-white">{formData.repository.license}</span>
                  </div>
                </div>
              </div>

              <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg p-4">
                <div className="flex">
                  <Check className="w-5 h-5 text-green-400 mr-3 mt-0.5" />
                  <div>
                    <h4 className="text-sm font-medium text-green-800 dark:text-green-200">
                      Automatic Processing
                    </h4>
                    <p className="text-sm text-green-700 dark:text-green-300 mt-1">
                      Your submission will be automatically validated and published immediately. 
                      Our system checks repository accessibility, license information, and basic MCP compliance.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex justify-between mt-8 pt-6 border-t border-gray-200 dark:border-gray-700">
            <button
              onClick={() => setStep(Math.max(1, step - 1))}
              disabled={step === 1}
              className="px-6 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Previous
            </button>
            
            <button
              onClick={() => {
                if (step < 4) {
                  setStep(step + 1);
                } else {
                  // Handle submission
                  console.log('Submitting:', formData);
                  alert('MCP entry added successfully! It will be published immediately after validation.');
                }
              }}
              className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700"
            >
              {step === 4 ? 'Add MCP Entry' : 'Next'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
