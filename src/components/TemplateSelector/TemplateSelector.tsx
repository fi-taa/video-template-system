import React from 'react';
import { Template } from '../../types/template';
import { Upload, X } from 'lucide-react';

interface TemplateSelectorProps {
  template: Template;
  onCustomize: (template: Template, customizations: any) => void;
  onClose: () => void;
}

export const TemplateSelector: React.FC<TemplateSelectorProps> = ({
  template,
  onCustomize,
  onClose
}) => {
  const [customizations, setCustomizations] = React.useState({
    // Basic content
    title: '',
    subtitle: '',
    description: '',
    ctaText: 'Learn More',
    
    // Product/App details
    productName: '',
    appName: '',
    featureText: '',
    useCaseText: '',
    brandName: '',
    tagline: '',
    
    // Visual customization
    primaryColor: '#3B82F6',
    secondaryColor: '#1F2937',
    accentColor: '#10B981',
    
    // SaaS specific
    keyFeature1: '',
    keyFeature2: '',
    keyFeature3: '',
    demoScene: 'dashboard',
    
    // Media
    logoUrl: '',
    imageUrl: '',
    videoUrl: '',
    socialHandle: '',
    
    // Additional text fields
    text1: '',
    text2: '',
    text3: '',
    text4: ''
  });

  const [uploadedFiles, setUploadedFiles] = React.useState<{
    logo?: File;
    image?: File;
    video?: File;
  }>({});

  const handleCustomize = () => {
    onCustomize(template, customizations);
    onClose();
  };

  const handleFileUpload = (type: 'logo' | 'image' | 'video', file: File) => {
    setUploadedFiles(prev => ({ ...prev, [type]: file }));
    
    // Create a temporary URL for preview
    const url = URL.createObjectURL(file);
    setCustomizations(prev => ({
      ...prev,
      [`${type}Url`]: url
    }));
  };

  const removeFile = (type: 'logo' | 'image' | 'video') => {
    setUploadedFiles(prev => {
      const newFiles = { ...prev };
      delete newFiles[type];
      return newFiles;
    });
    
    setCustomizations(prev => ({
      ...prev,
      [`${type}Url`]: ''
    }));
  };

  const isSaaSTemplate = template.id === 'saas-demo';
  const isProductTemplate = template.id === 'product-showcase';

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white dark:bg-gray-800 rounded-lg p-6 max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
            Customize Template: {template.name}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
          >
            ✕
          </button>
        </div>

        <div className="space-y-6">
          {/* Template Preview */}
          <div className="bg-gray-100 dark:bg-gray-700 rounded-lg p-4">
            <h3 className="font-medium text-gray-900 dark:text-white mb-2">Template Structure</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {template.structure?.segments.map((segment, index) => (
                <div key={index} className="flex items-center space-x-3 p-2 bg-white dark:bg-gray-600 rounded">
                  <span className="text-gray-500 dark:text-gray-400 text-xs font-mono w-16">
                    {segment.start}s-{segment.end}s
                  </span>
                  <span className={`px-2 py-1 rounded text-xs font-medium ${
                    segment.type === 'opening' ? 'bg-blue-100 text-blue-600 dark:bg-blue-900 dark:text-blue-400' :
                    segment.type === 'demo-shot' ? 'bg-green-100 text-green-600 dark:bg-green-900 dark:text-green-400' :
                    segment.type === 'feature-text' ? 'bg-purple-100 text-purple-600 dark:bg-purple-900 dark:text-purple-400' :
                    segment.type === 'use-case' ? 'bg-orange-100 text-orange-600 dark:bg-orange-900 dark:text-orange-400' :
                    segment.type === 'cta' ? 'bg-red-100 text-red-600 dark:bg-red-900 dark:text-red-400' :
                    'bg-gray-100 text-gray-600 dark:bg-gray-900 dark:text-gray-400'
                  }`}>
                    {segment.type}
                  </span>
                  <span className="text-gray-600 dark:text-gray-300 text-xs flex-1">
                    {segment.description}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Customization Fields */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Basic Information */}
            <div className="space-y-4">
              <h4 className="font-medium text-gray-900 dark:text-white border-b border-gray-200 dark:border-gray-600 pb-2">
                Basic Information
              </h4>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Title
                </label>
                <input
                  type="text"
                  value={customizations.title}
                  onChange={(e) => setCustomizations({...customizations, title: e.target.value})}
                  placeholder="Enter title"
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Subtitle
                </label>
                <input
                  type="text"
                  value={customizations.subtitle}
                  onChange={(e) => setCustomizations({...customizations, subtitle: e.target.value})}
                  placeholder="Enter subtitle"
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  {isSaaSTemplate ? 'App/Product Name' : 'Product Name'}
                </label>
                <input
                  type="text"
                  value={customizations.productName}
                  onChange={(e) => setCustomizations({...customizations, productName: e.target.value})}
                  placeholder={isSaaSTemplate ? "Enter app name" : "Enter product name"}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Brand Name
                </label>
                <input
                  type="text"
                  value={customizations.brandName}
                  onChange={(e) => setCustomizations({...customizations, brandName: e.target.value})}
                  placeholder="Enter brand name"
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Tagline
                </label>
                <input
                  type="text"
                  value={customizations.tagline}
                  onChange={(e) => setCustomizations({...customizations, tagline: e.target.value})}
                  placeholder="Enter tagline"
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>

            {/* Content */}
            <div className="space-y-4">
              <h4 className="font-medium text-gray-900 dark:text-white border-b border-gray-200 dark:border-gray-600 pb-2">
                Content
              </h4>

              {isSaaSTemplate ? (
                <>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Key Feature 1
                    </label>
                    <input
                      type="text"
                      value={customizations.keyFeature1}
                      onChange={(e) => setCustomizations({...customizations, keyFeature1: e.target.value})}
                      placeholder="e.g., Real-time collaboration"
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Key Feature 2
                    </label>
                    <input
                      type="text"
                      value={customizations.keyFeature2}
                      onChange={(e) => setCustomizations({...customizations, keyFeature2: e.target.value})}
                      placeholder="e.g., Advanced analytics"
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Use Case Description
                    </label>
                    <input
                      type="text"
                      value={customizations.useCaseText}
                      onChange={(e) => setCustomizations({...customizations, useCaseText: e.target.value})}
                      placeholder="e.g., Streamline your workflow"
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </>
              ) : (
                <>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Feature Text
                    </label>
                    <input
                      type="text"
                      value={customizations.featureText}
                      onChange={(e) => setCustomizations({...customizations, featureText: e.target.value})}
                      placeholder="Enter feature description"
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Description
                    </label>
                    <textarea
                      value={customizations.description}
                      onChange={(e) => setCustomizations({...customizations, description: e.target.value})}
                      placeholder="Enter description"
                      rows={3}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </>
              )}

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  CTA Text
                </label>
                <input
                  type="text"
                  value={customizations.ctaText}
                  onChange={(e) => setCustomizations({...customizations, ctaText: e.target.value})}
                  placeholder="Learn More"
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>

            {/* Media Upload */}
            <div className="space-y-4">
              <h4 className="font-medium text-gray-900 dark:text-white border-b border-gray-200 dark:border-gray-600 pb-2">
                Media
              </h4>

              {/* Logo Upload */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Logo
                </label>
                {customizations.logoUrl ? (
                  <div className="relative">
                    <img 
                      src={customizations.logoUrl} 
                      alt="Logo preview" 
                      className="w-20 h-20 object-contain border border-gray-300 dark:border-gray-600 rounded"
                    />
                    <button
                      onClick={() => removeFile('logo')}
                      className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ) : (
                  <label className="flex items-center justify-center w-20 h-20 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg cursor-pointer hover:border-gray-400 dark:hover:border-gray-500">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => e.target.files?.[0] && handleFileUpload('logo', e.target.files[0])}
                      className="hidden"
                    />
                    <Upload className="w-6 h-6 text-gray-400" />
                  </label>
                )}
              </div>

              {/* Image Upload */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Product Image
                </label>
                {customizations.imageUrl ? (
                  <div className="relative">
                    <img 
                      src={customizations.imageUrl} 
                      alt="Image preview" 
                      className="w-32 h-24 object-cover border border-gray-300 dark:border-gray-600 rounded"
                    />
                    <button
                      onClick={() => removeFile('image')}
                      className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ) : (
                  <label className="flex items-center justify-center w-32 h-24 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg cursor-pointer hover:border-gray-400 dark:hover:border-gray-500">
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => e.target.files?.[0] && handleFileUpload('image', e.target.files[0])}
                      className="hidden"
                    />
                    <Upload className="w-6 h-6 text-gray-400" />
                  </label>
                )}
              </div>

              {/* Video Upload */}
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Background Video (Optional)
                </label>
                {customizations.videoUrl ? (
                  <div className="relative">
                    <video 
                      src={customizations.videoUrl} 
                      className="w-32 h-24 object-cover border border-gray-300 dark:border-gray-600 rounded"
                      controls
                    />
                    <button
                      onClick={() => removeFile('video')}
                      className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ) : (
                  <label className="flex items-center justify-center w-32 h-24 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg cursor-pointer hover:border-gray-400 dark:hover:border-gray-500">
                    <input
                      type="file"
                      accept="video/*"
                      onChange={(e) => e.target.files?.[0] && handleFileUpload('video', e.target.files[0])}
                      className="hidden"
                    />
                    <Upload className="w-6 h-6 text-gray-400" />
                  </label>
                )}
              </div>
            </div>

            {/* Visual Customization */}
            <div className="space-y-4">
              <h4 className="font-medium text-gray-900 dark:text-white border-b border-gray-200 dark:border-gray-600 pb-2">
                Visual Style
              </h4>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Primary Color
                </label>
                <input
                  type="color"
                  value={customizations.primaryColor}
                  onChange={(e) => setCustomizations({...customizations, primaryColor: e.target.value})}
                  className="w-full h-10 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Secondary Color
                </label>
                <input
                  type="color"
                  value={customizations.secondaryColor}
                  onChange={(e) => setCustomizations({...customizations, secondaryColor: e.target.value})}
                  className="w-full h-10 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700"
                />
              </div>

              {isSaaSTemplate && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Accent Color
                  </label>
                  <input
                    type="color"
                    value={customizations.accentColor}
                    onChange={(e) => setCustomizations({...customizations, accentColor: e.target.value})}
                    className="w-full h-10 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700"
                  />
                </div>
              )}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200 dark:border-gray-600">
            <button
              onClick={onClose}
              className="px-4 py-2 text-gray-700 dark:text-gray-300 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleCustomize}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Add to Timeline
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
