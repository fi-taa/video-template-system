import React from 'react';
import { Template } from '../../types/template';
import { X, Play, Pause } from 'lucide-react';

interface TemplatePreviewProps {
  template: Template;
  onClose: () => void;
  onCustomize: () => void;
}

export const TemplatePreview: React.FC<TemplatePreviewProps> = ({
  template,
  onClose,
  onCustomize
}) => {
  const [isPlaying, setIsPlaying] = React.useState(false);
  const [currentTime, setCurrentTime] = React.useState(0);
  const [animationFrame, setAnimationFrame] = React.useState<number | null>(null);

  // Animation loop for preview playback
  React.useEffect(() => {
    if (isPlaying && template.structure) {
      const animate = (timestamp: number) => {
        const newTime = (currentTime + 0.1) % template.duration;
        setCurrentTime(newTime);
        
        if (isPlaying) {
          const frame = requestAnimationFrame(animate);
          setAnimationFrame(frame);
        }
      };
      
      const frame = requestAnimationFrame(animate);
      setAnimationFrame(frame);
    } else if (animationFrame) {
      cancelAnimationFrame(animationFrame);
      setAnimationFrame(null);
    }

    return () => {
      if (animationFrame) {
        cancelAnimationFrame(animationFrame);
      }
    };
  }, [isPlaying, currentTime, template.duration, template.structure]);

  const togglePlayback = () => {
    setIsPlaying(!isPlaying);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getCurrentSegment = () => {
    if (!template.structure) return null;
    
    for (const segment of template.structure.segments) {
      if (currentTime >= segment.start && currentTime < segment.end) {
        return {
          ...segment,
          progress: (currentTime - segment.start) / (segment.end - segment.start)
        };
      }
    }
    return null;
  };

  const renderPreviewContent = () => {
    const currentSegment = getCurrentSegment();
    if (!currentSegment) return null;

    const baseStyle = {
      position: 'absolute' as const,
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: `linear-gradient(135deg, #3B82F620, #1F293720)`,
      color: '#3B82F6',
      fontFamily: 'system-ui, sans-serif',
      overflow: 'hidden'
    };

    switch (currentSegment.type) {
      case 'opening':
      case 'title':
        return (
          <div style={baseStyle}>
            <div style={{
              fontSize: '2rem',
              fontWeight: 'bold',
              opacity: Math.min(1, currentSegment.progress * 2),
              transform: `scale(${0.5 + currentSegment.progress * 0.5})`,
              textAlign: 'center'
            }}>
              {template.name}
            </div>
          </div>
        );

      case 'demo-shot':
      case 'product-rotation':
        return (
          <div style={baseStyle}>
            <div style={{
              width: '60%',
              height: '40%',
              background: '#fff',
              borderRadius: '8px',
              boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
              transform: `rotateY(${currentSegment.progress * 360}deg)`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '1rem',
              color: '#333'
            }}>
              Demo
            </div>
          </div>
        );

      case 'feature-text':
        return (
          <div style={baseStyle}>
            <div style={{
              textAlign: 'center',
              opacity: Math.min(1, currentSegment.progress * 2),
              transform: `translateY(${20 - currentSegment.progress * 20}px)`
            }}>
              <div style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>
                Key Feature
              </div>
              <div style={{ fontSize: '1rem', opacity: 0.8 }}>
                Feature description
              </div>
            </div>
          </div>
        );

      case 'use-case':
        return (
          <div style={baseStyle}>
            <div style={{
              textAlign: 'center',
              opacity: Math.min(1, currentSegment.progress * 2),
              transform: `scale(${0.8 + currentSegment.progress * 0.2})`
            }}>
              <div style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>
                💡
              </div>
              <div style={{ fontSize: '1rem', fontWeight: '500' }}>
                Use Case Example
              </div>
            </div>
          </div>
        );

      case 'cta':
        return (
          <div style={baseStyle}>
            <button style={{
              padding: '0.8rem 1.5rem',
              fontSize: '1rem',
              fontWeight: 'bold',
              background: '#3B82F6',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              opacity: Math.min(1, currentSegment.progress * 3),
              transform: `scale(${0.8 + currentSegment.progress * 0.2})`,
              cursor: 'pointer'
            }}>
              Call to Action
            </button>
          </div>
        );

      case 'outro':
      case 'branding':
        return (
          <div style={baseStyle}>
            <div style={{
              textAlign: 'center',
              opacity: Math.min(1, currentSegment.progress * 2)
            }}>
              <div style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>
                Brand Name
              </div>
              <div style={{ fontSize: '0.9rem', opacity: 0.7 }}>
                Tagline
              </div>
            </div>
          </div>
        );

      default:
        return (
          <div style={baseStyle}>
            <div style={{
              textAlign: 'center',
              opacity: Math.min(1, currentSegment.progress * 2),
              transform: `scale(${0.8 + currentSegment.progress * 0.2})`
            }}>
              <div style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>
                {template.name}
              </div>
              <div style={{ fontSize: '1rem', opacity: 0.8 }}>
                Template Content
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white dark:bg-gray-800 rounded-lg p-6 max-w-2xl w-full mx-4">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
            Template Preview: {template.name}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
          >
            ✕
          </button>
        </div>

        <div className="space-y-6">
          {/* Template Info */}
          <div className="bg-gray-100 dark:bg-gray-700 rounded-lg p-4">
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <span className="font-medium text-gray-700 dark:text-gray-300">Duration:</span>
                <span className="ml-2 text-gray-600 dark:text-gray-400">{formatTime(template.duration)}</span>
              </div>
              <div>
                <span className="font-medium text-gray-700 dark:text-gray-300">Category:</span>
                <span className="ml-2 text-gray-600 dark:text-gray-400">{template.category}</span>
              </div>
            </div>
            {template.description && (
              <p className="text-gray-600 dark:text-gray-400 mt-2 text-sm">
                {template.description}
              </p>
            )}
          </div>

          {/* Video Preview */}
          <div className="relative">
            <div className="aspect-video bg-gray-100 dark:bg-gray-700 rounded-lg relative overflow-hidden">
              {renderPreviewContent()}
              
              {/* Progress indicator */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gray-200 dark:bg-gray-600">
                <div 
                  className="h-full bg-blue-500 transition-all duration-100"
                  style={{ 
                    width: `${(currentTime / template.duration) * 100}%` 
                  }}
                />
              </div>
            </div>
            
            {/* Playback Controls */}
            <div className="flex items-center justify-center space-x-4 mt-4">
              <button
                onClick={togglePlayback}
                className="p-3 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors"
              >
                {isPlaying ? (
                  <Pause className="w-5 h-5" />
                ) : (
                  <Play className="w-5 h-5" />
                )}
              </button>
            </div>
            
            {/* Time Display */}
            <div className="text-center mt-2">
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {formatTime(currentTime)} / {formatTime(template.duration)}
              </p>
            </div>
          </div>

          {/* Template Structure */}
          {template.structure && (
            <div className="bg-gray-100 dark:bg-gray-700 rounded-lg p-4">
              <h3 className="font-medium text-gray-900 dark:text-white mb-3">Template Structure</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {template.structure.segments.map((segment, index) => (
                  <div key={index} className="flex items-center space-x-2 text-xs">
                    <span className="text-gray-500 dark:text-gray-400 w-12 font-mono">
                      {segment.start}s-{segment.end}s
                    </span>
                    <span className="bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400 px-2 py-1 rounded">
                      {segment.type}
                    </span>
                    <span className="text-gray-600 dark:text-gray-300 flex-1">
                      {segment.description}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex justify-end space-x-3 pt-4 border-t border-gray-200 dark:border-gray-600">
            <button
              onClick={onClose}
              className="px-4 py-2 text-gray-700 dark:text-gray-300 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
            >
              Close
            </button>
            <button
              onClick={onCustomize}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Customize & Add to Timeline
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}; 