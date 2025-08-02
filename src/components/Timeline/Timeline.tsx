import React from 'react';
import { VideoSegment } from '../../types/template';
import { Trash2, Play, Pause, GripVertical } from 'lucide-react';

interface TimelineProps {
  segments: VideoSegment[];
  currentTime: number;
  totalDuration: number;
  onRemoveSegment: (segmentId: string) => void;
  onReorderSegments: (newOrder: VideoSegment[]) => void;
  onTimeUpdate: (time: number) => void;
  formatTime: (seconds: number) => string;
}

export const Timeline: React.FC<TimelineProps> = ({
  segments,
  currentTime,
  totalDuration,
  onRemoveSegment,
  onReorderSegments,
  onTimeUpdate,
  formatTime
}) => {
  const timelineRef = React.useRef<HTMLDivElement>(null);
  const [draggedIndex, setDraggedIndex] = React.useState<number | null>(null);
  const [dragOverIndex, setDragOverIndex] = React.useState<number | null>(null);

  const handleTimelineClick = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!timelineRef.current) return;
    
    const rect = timelineRef.current.getBoundingClientRect();
    const clickX = event.clientX - rect.left;
    const timelineWidth = rect.width;
    const clickPercentage = clickX / timelineWidth;
    const newTime = clickPercentage * totalDuration;
    
    onTimeUpdate(newTime);
  };

  const handleDragStart = (e: React.DragEvent, index: number) => {
    setDraggedIndex(index);
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/html', index.toString());
  };

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    setDragOverIndex(index);
  };

  const handleDragLeave = () => {
    setDragOverIndex(null);
  };

  const handleDrop = (e: React.DragEvent, dropIndex: number) => {
    e.preventDefault();
    
    if (draggedIndex === null || draggedIndex === dropIndex) {
      setDraggedIndex(null);
      setDragOverIndex(null);
      return;
    }

    const newSegments = [...segments];
    const draggedSegment = newSegments[draggedIndex];
    
    // Remove the dragged item
    newSegments.splice(draggedIndex, 1);
    
    // Insert at the new position
    newSegments.splice(dropIndex, 0, draggedSegment);
    
    // Update start times
    let accumulatedTime = 0;
    newSegments.forEach(segment => {
      segment.startTime = accumulatedTime;
      accumulatedTime += segment.duration;
    });
    
    onReorderSegments(newSegments);
    setDraggedIndex(null);
    setDragOverIndex(null);
  };

  const getSegmentColor = (templateId: string) => {
    switch (templateId) {
      case 'saas-demo':
        return 'bg-blue-500';
      case 'product-showcase':
        return 'bg-green-500';
      case '1': // Modern Intro
        return 'bg-purple-500';
      case '2': // Product Showcase
        return 'bg-orange-500';
      case '3': // Call to Action
        return 'bg-red-500';
      case '4': // Testimonial
        return 'bg-pink-500';
      case '5': // Data Visualization
        return 'bg-indigo-500';
      case '6': // Team Introduction
        return 'bg-teal-500';
      case '7': // Pricing Table
        return 'bg-yellow-500';
      case '8': // Outro
        return 'bg-gray-500';
      default:
        return 'bg-gray-400';
    }
  };

  if (segments.length === 0) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
        <div className="p-6 border-b border-gray-200 dark:border-gray-700">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
            Timeline
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
            Total Duration: {formatTime(totalDuration)}
          </p>
        </div>
        <div className="p-6">
          <div className="text-center py-8">
            <p className="text-gray-500 dark:text-gray-400">
              Timeline is empty. Add templates to create your video.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700">
      <div className="p-6 border-b border-gray-200 dark:border-gray-700">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
          Timeline
        </h2>
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
          Total Duration: {formatTime(totalDuration)}
        </p>
        <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">
          Drag segments to reorder them
        </p>
      </div>
      
      <div className="p-6">
        {/* Visual Timeline */}
        <div className="mb-6">
          <div 
            ref={timelineRef}
            className="relative h-16 bg-gray-100 dark:bg-gray-700 rounded-lg cursor-pointer overflow-hidden"
            onClick={handleTimelineClick}
          >
            {/* Timeline segments */}
            {segments.map((segment, index) => {
              const segmentStart = segments
                .slice(0, index)
                .reduce((sum, s) => sum + s.duration, 0);
              const segmentWidth = (segment.duration / totalDuration) * 100;
              const segmentLeft = (segmentStart / totalDuration) * 100;
              
              return (
                <div
                  key={segment.id}
                  className={`absolute h-full ${getSegmentColor(segment.templateId)} opacity-80 hover:opacity-100 transition-opacity`}
                  style={{
                    left: `${segmentLeft}%`,
                    width: `${segmentWidth}%`
                  }}
                  title={`${segment.template.name} (${formatTime(segment.duration)})`}
                >
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-white text-xs font-medium px-2 truncate">
                      {segment.template.name}
                    </span>
                  </div>
                </div>
              );
            })}
            
            {/* Playhead */}
            <div 
              className="absolute top-0 bottom-0 w-0.5 bg-red-500 z-10"
              style={{ left: `${(currentTime / totalDuration) * 100}%` }}
            />
          </div>
          
          {/* Time markers */}
          <div className="flex justify-between text-xs text-gray-500 dark:text-gray-400 mt-2">
            <span>0:00</span>
            <span>{formatTime(totalDuration)}</span>
          </div>
        </div>

        {/* Segment list */}
        <div className="space-y-3">
          {segments.map((segment, index) => {
            const segmentStart = segments
              .slice(0, index)
              .reduce((sum, s) => sum + s.duration, 0);
            
            const isDragging = draggedIndex === index;
            const isDragOver = dragOverIndex === index;
            
            return (
              <div
                key={segment.id}
                draggable
                onDragStart={(e) => handleDragStart(e, index)}
                onDragOver={(e) => handleDragOver(e, index)}
                onDragLeave={handleDragLeave}
                onDrop={(e) => handleDrop(e, index)}
                className={`flex items-center justify-between p-4 border border-gray-200 dark:border-gray-700 rounded-lg transition-all duration-200 ${
                  isDragging 
                    ? 'opacity-50 scale-95 shadow-lg' 
                    : isDragOver 
                    ? 'border-blue-400 bg-blue-50 dark:bg-blue-900/20' 
                    : 'hover:bg-gray-50 dark:hover:bg-gray-700'
                }`}
              >
                <div className="flex items-center space-x-4">
                  {/* Drag handle */}
                  <div className="cursor-grab active:cursor-grabbing text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">
                    <GripVertical className="w-4 h-4" />
                  </div>
                  
                  <div className={`w-8 h-8 ${getSegmentColor(segment.templateId)} text-white rounded-full flex items-center justify-center text-sm font-medium`}>
                    {index + 1}
                  </div>
                  <div>
                    <h3 className="font-medium text-gray-900 dark:text-white">
                      {segment.template.name}
                    </h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {formatTime(segmentStart)} - {formatTime(segmentStart + segment.duration)}
                    </p>
                    {segment.customizations?.text && (
                      <p className="text-xs text-gray-400 dark:text-gray-500">
                        "{segment.customizations.text}"
                      </p>
                    )}
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-gray-500 dark:text-gray-400">
                    {formatTime(segment.duration)}
                  </span>
                  <button
                    onClick={() => onRemoveSegment(segment.id)}
                    className="p-1 text-red-500 hover:text-red-700 dark:hover:text-red-400 transition-colors"
                    title="Remove segment"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
