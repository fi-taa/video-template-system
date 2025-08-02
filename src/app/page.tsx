'use client';

import { useState } from 'react';
import { Play, Pause, Download, Settings, Plus, Trash2, Search, Eye } from 'lucide-react';
import { sampleTemplates } from '../data/sampleTemplates';
import { Template, VideoSegment } from '../types/template';
import { TemplateSelector } from '../components/TemplateSelector/TemplateSelector';
import { VideoPreview } from '../components/VideoPreview/VideoPreview';
import { Timeline } from '../components/Timeline/Timeline';
import { TemplatePreview } from '../components/TemplatePreview/TemplatePreview';

export default function Home() {
  const [selectedTemplates, setSelectedTemplates] = useState<Template[]>([]);
  const [videoSegments, setVideoSegments] = useState<VideoSegment[]>([]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [totalDuration, setTotalDuration] = useState(0);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedTemplate, setSelectedTemplate] = useState<Template | null>(null);
  const [showTemplateSelector, setShowTemplateSelector] = useState(false);
  const [showTemplatePreview, setShowTemplatePreview] = useState(false);

  const filteredTemplates = sampleTemplates.filter(template => {
    const matchesSearch = template.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         template.description?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || template.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const categories = ['all', ...Array.from(new Set(sampleTemplates.map(t => t.category)))];

  const addTemplateToTimeline = (template: Template) => {
    // Check if template has structure (needs customization)
    if (template.structure) {
      setSelectedTemplate(template);
      setShowTemplateSelector(true);
      return;
    }

    const newSegment: VideoSegment = {
      id: Date.now().toString(),
      templateId: template.id,
      startTime: totalDuration,
      duration: template.duration,
      template
    };
    
    setVideoSegments([...videoSegments, newSegment]);
    setTotalDuration(totalDuration + template.duration);
  };

  const showTemplatePreviewModal = (template: Template) => {
    setSelectedTemplate(template);
    setShowTemplatePreview(true);
  };

  const handleTemplateCustomization = (template: Template, customizations: {
    title: string;
    subtitle: string;
    description: string;
    ctaText: string;
    productName: string;
    appName: string;
    featureText: string;
    useCaseText: string;
    brandName: string;
    tagline: string;
    primaryColor: string;
    secondaryColor: string;
    accentColor: string;
    keyFeature1: string;
    keyFeature2: string;
    keyFeature3: string;
    demoScene: string;
    logoUrl: string;
    imageUrl: string;
    videoUrl: string;
    socialHandle: string;
    text1: string;
    text2: string;
    text3: string;
    text4: string;
  }) => {
    const newSegment: VideoSegment = {
      id: Date.now().toString(),
      templateId: template.id,
      startTime: totalDuration,
      duration: template.duration,
      template,
      customizations: {
        text: customizations.title || customizations.productName || customizations.appName,
        colors: {
          primary: customizations.primaryColor,
          secondary: customizations.secondaryColor
        },
        // Pass all customizations
        title: customizations.title,
        subtitle: customizations.subtitle,
        description: customizations.description,
        ctaText: customizations.ctaText,
        productName: customizations.productName,
        appName: customizations.appName,
        featureText: customizations.featureText,
        useCaseText: customizations.useCaseText,
        brandName: customizations.brandName,
        tagline: customizations.tagline,
        accentColor: customizations.accentColor,
        keyFeature1: customizations.keyFeature1,
        keyFeature2: customizations.keyFeature2,
        keyFeature3: customizations.keyFeature3,
        demoScene: customizations.demoScene,
        logoUrl: customizations.logoUrl,
        imageUrl: customizations.imageUrl,
        videoUrl: customizations.videoUrl,
        socialHandle: customizations.socialHandle,
        text1: customizations.text1,
        text2: customizations.text2,
        text3: customizations.text3,
        text4: customizations.text4
      }
    };
    
    setVideoSegments([...videoSegments, newSegment]);
    setTotalDuration(totalDuration + template.duration);
  };

  const handleReorderSegments = (newSegments: VideoSegment[]) => {
    setVideoSegments(newSegments);
    // Recalculate total duration
    const newTotalDuration = newSegments.reduce((sum, segment) => sum + segment.duration, 0);
    setTotalDuration(newTotalDuration);
  };

  const removeSegment = (segmentId: string) => {
    const segment = videoSegments.find(s => s.id === segmentId);
    if (segment) {
      setVideoSegments(videoSegments.filter(s => s.id !== segmentId));
      setTotalDuration(totalDuration - segment.duration);
    }
  };

  const togglePlayback = () => {
    setIsPlaying(!isPlaying);
  };

  const handleTimeUpdate = (newTime: number) => {
    setCurrentTime(newTime);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Header */}
      <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-xl font-bold text-gray-900 dark:text-white">
                Video Template System
              </h1>
            </div>
            <div className="flex items-center space-x-4">
              <button className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                <Download className="w-4 h-4 mr-2" />
                Export Video
              </button>
              <button className="p-2 text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200">
                <Settings className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Template Library */}
          <div className="lg:col-span-1">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
              <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Template Library
                </h2>
                <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                  Click templates to add to timeline
                </p>
              </div>
              <div className="p-6">
                {/* Search and Filter */}
                <div className="mb-4 space-y-3">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
                    <input
                      type="text"
                      placeholder="Search templates..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <select
                    value={selectedCategory}
                    onChange={(e) => setSelectedCategory(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    {categories.map(category => (
                      <option key={category} value={category}>
                        {category === 'all' ? 'All Categories' : category}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="grid grid-cols-1 gap-4">
                  {filteredTemplates.map((template) => (
                    <div
                      key={template.id}
                      className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:border-blue-300 dark:hover:border-blue-600 transition-colors"
                    >
                      <div className="aspect-video bg-gray-100 dark:bg-gray-700 rounded mb-3 flex items-center justify-center relative overflow-hidden cursor-pointer group"
                           onClick={() => showTemplatePreviewModal(template)}>
                        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-purple-500/20 group-hover:from-blue-500/30 group-hover:to-purple-500/30 transition-all duration-200"></div>
                        <span className="text-gray-500 dark:text-gray-400 text-sm font-medium relative z-10 group-hover:text-gray-700 dark:group-hover:text-gray-200 transition-colors">
                          {template.name}
                        </span>
                        <div className="absolute bottom-2 right-2 bg-black/50 text-white text-xs px-2 py-1 rounded">
                          {formatTime(template.duration)}
                        </div>
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-200 flex items-center justify-center">
                          <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                            <Eye className="w-8 h-8 text-white" />
                          </div>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between items-start">
                          <div>
                            <h3 className="font-medium text-gray-900 dark:text-white">
                              {template.name}
                            </h3>
                            <p className="text-sm text-gray-500 dark:text-gray-400">
                              {template.category}
                            </p>
                          </div>
                        </div>
                        {template.description && (
                          <p className="text-xs text-gray-500 dark:text-gray-400 line-clamp-2">
                            {template.description}
                          </p>
                        )}
                        {template.tags && template.tags.length > 0 && (
                          <div className="flex flex-wrap gap-1">
                            {template.tags.slice(0, 2).map(tag => (
                              <span key={tag} className="text-xs bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400 px-2 py-1 rounded">
                                {tag}
                              </span>
                            ))}
                          </div>
                        )}
                        
                        {/* Template Actions */}
                        <div className="flex space-x-2 mt-3">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              showTemplatePreviewModal(template);
                            }}
                            className="flex items-center text-xs text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300"
                          >
                            <Eye className="w-3 h-3 mr-1" />
                            Preview
                          </button>
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              addTemplateToTimeline(template);
                            }}
                            className="flex items-center text-xs text-green-600 dark:text-green-400 hover:text-green-700 dark:hover:text-green-300"
                          >
                            <Plus className="w-3 h-3 mr-1" />
                            Add
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Video Preview */}
          <div className="lg:col-span-2">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
              <div className="p-6 border-b border-gray-200 dark:border-gray-700">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Video Preview
                </h2>
              </div>
              <div className="p-6">
                {/* Video Preview Component */}
                <VideoPreview
                  segments={videoSegments}
                  currentTime={currentTime}
                  isPlaying={isPlaying}
                  onTimeUpdate={handleTimeUpdate}
                />
                
                {/* Playback Controls */}
                <div className="flex items-center justify-center space-x-4 mt-4">
                  <button
                    onClick={togglePlayback}
                    className="p-3 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors"
                    disabled={videoSegments.length === 0}
                  >
                    {isPlaying ? (
                      <Pause className="w-5 h-5" />
                    ) : (
                      <Play className="w-5 h-5" />
                    )}
                  </button>
                </div>
                
                {/* Time Display */}
                {videoSegments.length > 0 && (
                  <div className="text-center mt-2">
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {formatTime(currentTime)} / {formatTime(totalDuration)}
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Timeline */}
            <div className="mt-8">
              <Timeline
                segments={videoSegments}
                currentTime={currentTime}
                totalDuration={totalDuration}
                onRemoveSegment={removeSegment}
                onReorderSegments={handleReorderSegments}
                onTimeUpdate={handleTimeUpdate}
                formatTime={formatTime}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Template Selector Modal */}
      {showTemplateSelector && selectedTemplate && (
        <TemplateSelector
          template={selectedTemplate}
          onCustomize={handleTemplateCustomization}
          onClose={() => {
            setShowTemplateSelector(false);
            setSelectedTemplate(null);
          }}
        />
      )}

      {/* Template Preview Modal */}
      {showTemplatePreview && selectedTemplate && (
        <TemplatePreview
          template={selectedTemplate}
          onClose={() => {
            setShowTemplatePreview(false);
            setSelectedTemplate(null);
          }}
          onCustomize={() => {
            setShowTemplatePreview(false);
            setShowTemplateSelector(true);
          }}
        />
      )}
    </div>
  );
}
