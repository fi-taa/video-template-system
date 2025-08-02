import React from 'react';
import { VideoSegment } from '../../types/template';

interface VideoPreviewProps {
  segments: VideoSegment[];
  currentTime: number;
  isPlaying: boolean;
  onTimeUpdate: (time: number) => void;
}

export const VideoPreview: React.FC<VideoPreviewProps> = ({
  segments,
  currentTime,
  isPlaying,
  onTimeUpdate
}) => {
  const [animationFrame, setAnimationFrame] = React.useState<number | null>(null);

  // Animation loop for video playback
  React.useEffect(() => {
    if (isPlaying && segments.length > 0) {
      const totalDuration = segments.reduce((sum, segment) => sum + segment.duration, 0);
      
      const animate = (timestamp: number) => {
        const newTime = (currentTime + 0.1) % totalDuration;
        onTimeUpdate(newTime);
        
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
  }, [isPlaying, currentTime, segments]);

  // Find current segment based on time
  const getCurrentSegment = () => {
    let accumulatedTime = 0;
    for (const segment of segments) {
      if (currentTime >= accumulatedTime && currentTime < accumulatedTime + segment.duration) {
        return {
          segment,
          segmentTime: currentTime - accumulatedTime,
          segmentProgress: (currentTime - accumulatedTime) / segment.duration
        };
      }
      accumulatedTime += segment.duration;
    }
    return null;
  };

  const currentSegmentData = getCurrentSegment();

  const renderSegmentContent = (segment: VideoSegment, segmentTime: number, progress: number) => {
    const customizations = segment.customizations;
    const template = segment.template;

    // Render based on template type
    if (template.id === 'saas-demo') {
      return renderSaaSDemo(segment, segmentTime, progress, customizations);
    } else if (template.id === 'product-showcase') {
      return renderProductShowcase(segment, segmentTime, progress, customizations);
    } else {
      return renderGenericTemplate(segment, segmentTime, progress, customizations);
    }
  };

  const renderSaaSDemo = (segment: VideoSegment, segmentTime: number, progress: number, customizations: any) => {
    const { structure } = segment.template;
    if (!structure) return null;

    // Find current structure segment
    const currentStructureSegment = structure.segments.find(s => 
      segmentTime >= s.start && segmentTime < s.end
    );

    if (!currentStructureSegment) return null;

    const baseStyle = {
      position: 'absolute' as const,
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: customizations?.imageUrl 
        ? `linear-gradient(135deg, rgba(0,0,0,0.3), rgba(0,0,0,0.3)), url(${customizations.imageUrl})`
        : `linear-gradient(135deg, ${customizations?.colors?.primary || '#3B82F6'}20, ${customizations?.colors?.secondary || '#1F2937'}20)`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      color: customizations?.colors?.primary || '#3B82F6',
      fontFamily: 'system-ui, sans-serif',
      overflow: 'hidden'
    };

    switch (currentStructureSegment.type) {
      case 'opening':
        return (
          <div style={baseStyle}>
            {customizations?.logoUrl && (
              <div style={{
                position: 'absolute',
                top: '20px',
                left: '20px',
                opacity: Math.min(1, progress * 2)
              }}>
                <img 
                  src={customizations.logoUrl} 
                  alt="Logo" 
                  style={{ height: '40px', width: 'auto' }}
                />
              </div>
            )}
            <div style={{
              fontSize: '3rem',
              fontWeight: 'bold',
              opacity: Math.min(1, progress * 2),
              transform: `scale(${0.5 + progress * 0.5})`,
              transition: 'all 0.3s ease',
              textAlign: 'center'
            }}>
              {customizations?.title || customizations?.productName || customizations?.appName || 'Your App'}
            </div>
            {customizations?.subtitle && (
              <div style={{
                fontSize: '1.5rem',
                opacity: Math.min(1, progress * 2),
                marginTop: '1rem',
                textAlign: 'center'
              }}>
                {customizations.subtitle}
              </div>
            )}
          </div>
        );

      case 'demo-shot':
        return (
          <div style={baseStyle}>
            <div style={{
              width: '80%',
              height: '60%',
              background: '#fff',
              borderRadius: '12px',
              boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
              transform: `rotateY(${progress * 360}deg)`,
              transition: 'transform 0.5s ease',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '1.5rem',
              color: '#333'
            }}>
              {customizations?.demoScene || 'Dashboard'} View
            </div>
          </div>
        );

      case 'feature-text':
        return (
          <div style={baseStyle}>
            <div style={{
              textAlign: 'center',
              opacity: Math.min(1, progress * 2),
              transform: `translateY(${20 - progress * 20}px)`
            }}>
              <div style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '1rem' }}>
                {customizations?.keyFeature1 || 'Key Feature 1'}
              </div>
              <div style={{ fontSize: '1.2rem', opacity: 0.8 }}>
                {customizations?.keyFeature2 || 'Key Feature 2'}
              </div>
            </div>
          </div>
        );

      case 'use-case':
        return (
          <div style={baseStyle}>
            <div style={{
              textAlign: 'center',
              opacity: Math.min(1, progress * 2),
              transform: `scale(${0.8 + progress * 0.2})`
            }}>
              <div style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>
                💡
              </div>
              <div style={{ fontSize: '1.2rem', fontWeight: '500' }}>
                {customizations?.useCaseText || 'Streamline your workflow'}
              </div>
            </div>
          </div>
        );

      case 'cta':
        return (
          <div style={baseStyle}>
            <button style={{
              padding: '1rem 2rem',
              fontSize: '1.2rem',
              fontWeight: 'bold',
              background: customizations?.colors?.primary || '#3B82F6',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
              opacity: Math.min(1, progress * 3),
              transform: `scale(${0.8 + progress * 0.2})`,
              boxShadow: '0 4px 12px rgba(0,0,0,0.2)'
            }}>
              {customizations?.ctaText || 'Try Now'}
            </button>
          </div>
        );

      case 'outro':
        return (
          <div style={baseStyle}>
            <div style={{
              textAlign: 'center',
              opacity: Math.min(1, progress * 2),
              transform: `translateY(${10 - progress * 10}px)`
            }}>
              {customizations?.logoUrl && (
                <div style={{ marginBottom: '1rem' }}>
                  <img 
                    src={customizations.logoUrl} 
                    alt="Logo" 
                    style={{ height: '60px', width: 'auto' }}
                  />
                </div>
              )}
              <div style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>
                {customizations?.brandName || 'Your Brand'}
              </div>
              <div style={{ fontSize: '1rem', opacity: 0.7, marginBottom: '0.5rem' }}>
                {customizations?.tagline || 'Your tagline here'}
              </div>
              {customizations?.socialHandle && (
                <div style={{ fontSize: '0.9rem', opacity: 0.6 }}>
                  {customizations.socialHandle}
                </div>
              )}
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  const renderProductShowcase = (segment: VideoSegment, segmentTime: number, progress: number, customizations: any) => {
    const { structure } = segment.template;
    if (!structure) return null;

    const currentStructureSegment = structure.segments.find(s => 
      segmentTime >= s.start && segmentTime < s.end
    );

    if (!currentStructureSegment) return null;

    const baseStyle = {
      position: 'absolute' as const,
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: customizations?.imageUrl 
        ? `linear-gradient(135deg, rgba(0,0,0,0.3), rgba(0,0,0,0.3)), url(${customizations.imageUrl})`
        : `linear-gradient(135deg, ${customizations?.colors?.primary || '#3B82F6'}20, ${customizations?.colors?.secondary || '#1F2937'}20)`,
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      color: customizations?.colors?.primary || '#3B82F6',
      fontFamily: 'system-ui, sans-serif'
    };

    switch (currentStructureSegment.type) {
      case 'title':
        return (
          <div style={baseStyle}>
            {customizations?.logoUrl && (
              <div style={{
                position: 'absolute',
                top: '20px',
                left: '20px',
                opacity: Math.min(1, progress * 2)
              }}>
                <img 
                  src={customizations.logoUrl} 
                  alt="Logo" 
                  style={{ height: '40px', width: 'auto' }}
                />
              </div>
            )}
            <div style={{
              fontSize: '2.5rem',
              fontWeight: 'bold',
              opacity: Math.min(1, progress * 2),
              transform: `scale(${0.5 + progress * 0.5})`,
              textAlign: 'center'
            }}>
              {customizations?.title || customizations?.productName || 'Product Name'}
            </div>
            {customizations?.subtitle && (
              <div style={{
                fontSize: '1.2rem',
                opacity: Math.min(1, progress * 2),
                marginTop: '1rem',
                textAlign: 'center'
              }}>
                {customizations.subtitle}
              </div>
            )}
          </div>
        );

      case 'product-rotation':
        return (
          <div style={baseStyle}>
            {customizations?.imageUrl ? (
              <div style={{
                width: '200px',
                height: '200px',
                borderRadius: '50%',
                boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
                transform: `rotateY(${progress * 360}deg)`,
                overflow: 'hidden'
              }}>
                <img 
                  src={customizations.imageUrl} 
                  alt="Product" 
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>
            ) : (
              <div style={{
                width: '200px',
                height: '200px',
                background: '#fff',
                borderRadius: '50%',
                boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
                transform: `rotateY(${progress * 360}deg)`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '1.2rem',
                color: '#333'
              }}>
                Product
              </div>
            )}
          </div>
        );

      case 'feature-text':
        return (
          <div style={baseStyle}>
            <div style={{
              textAlign: 'center',
              opacity: Math.min(1, progress * 2),
              transform: `translateY(${20 - progress * 20}px)`
            }}>
              <div style={{ fontSize: '1.8rem', fontWeight: 'bold' }}>
                {customizations?.text || 'Amazing Feature'}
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
              background: customizations?.colors?.primary || '#3B82F6',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              opacity: Math.min(1, progress * 3),
              transform: `scale(${0.8 + progress * 0.2})`
            }}>
              {customizations?.ctaText || 'Shop Now'}
            </button>
          </div>
        );

      case 'branding':
        return (
          <div style={baseStyle}>
            <div style={{
              textAlign: 'center',
              opacity: Math.min(1, progress * 2)
            }}>
              <div style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>
                {customizations?.brandName || 'Brand'}
              </div>
              <div style={{ fontSize: '0.9rem', opacity: 0.7 }}>
                {customizations?.tagline || 'Tagline'}
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  const renderGenericTemplate = (segment: VideoSegment, segmentTime: number, progress: number, customizations: any) => {
    return (
      <div style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: `linear-gradient(135deg, ${customizations?.colors?.primary || '#3B82F6'}20, ${customizations?.colors?.secondary || '#1F2937'}20)`,
        color: customizations?.colors?.primary || '#3B82F6',
        fontFamily: 'system-ui, sans-serif'
      }}>
        <div style={{
          textAlign: 'center',
          opacity: Math.min(1, progress * 2),
          transform: `scale(${0.8 + progress * 0.2})`
        }}>
          <div style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '1rem' }}>
            {segment.template.name}
          </div>
          <div style={{ fontSize: '1rem', opacity: 0.8 }}>
            {customizations?.text || 'Template Content'}
          </div>
        </div>
      </div>
    );
  };

  if (segments.length === 0) {
    return (
      <div className="aspect-video bg-gray-100 dark:bg-gray-700 rounded-lg flex items-center justify-center">
        <div className="text-center">
          <p className="text-gray-500 dark:text-gray-400 mb-2">
            No video segments added
          </p>
          <p className="text-sm text-gray-400 dark:text-gray-500">
            Add templates from the library to get started
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="aspect-video bg-gray-100 dark:bg-gray-700 rounded-lg relative overflow-hidden">
      {currentSegmentData ? (
        renderSegmentContent(
          currentSegmentData.segment,
          currentSegmentData.segmentTime,
          currentSegmentData.segmentProgress
        )
      ) : (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <p className="text-gray-500 dark:text-gray-400">
              Loading preview...
            </p>
          </div>
        </div>
      )}
      
      {/* Progress indicator */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-gray-200 dark:bg-gray-600">
        <div 
          className="h-full bg-blue-500 transition-all duration-100"
          style={{ 
            width: `${(currentTime / segments.reduce((sum, s) => sum + s.duration, 0)) * 100}%` 
          }}
        />
      </div>
    </div>
  );
};
