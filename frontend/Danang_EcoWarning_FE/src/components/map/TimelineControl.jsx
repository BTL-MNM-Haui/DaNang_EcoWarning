import React from 'react';
import Slider from 'rc-slider';
import 'rc-slider/assets/index.css';
import { Play, Pause } from 'lucide-react'; // Nhớ cài: npm install lucide-react rc-slider

const TimelineControl = ({ 
  timeBounds, currentTime, setCurrentTime, 
  isPlaying, setIsPlaying, formatTime, formatDate 
}) => {
  if (!timeBounds || timeBounds.length < 2) return null;

  return (
    <div style={{
      position: 'absolute', bottom: '30px', left: '50%', transform: 'translateX(-50%)',
      width: '90%', maxWidth: '800px', 
      background: 'rgba(255, 255, 255, 0.95)', backdropFilter: 'blur(10px)',
      padding: '16px 24px', borderRadius: '16px', 
      boxShadow: '0 8px 32px rgba(0, 0, 0, 0.15)',
      zIndex: 1000, display: 'flex', alignItems: 'center', gap: '16px',
      border: '1px solid rgba(255, 255, 255, 0.5)'
    }}>
      <button 
        onClick={() => setIsPlaying(!isPlaying)}
        style={{
          width: '48px', height: '48px', borderRadius: '50%', border: 'none',
          background: '#2563eb', color: 'white', cursor: 'pointer',
          display: 'flex', justifyContent: 'center', alignItems: 'center',
          boxShadow: '0 4px 12px rgba(37, 99, 235, 0.3)',
          transition: 'transform 0.2s', flexShrink: 0
        }}
        onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
        onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
      >
        {isPlaying ? <Pause size={20} fill="white" /> : <Play size={20} fill="white" style={{ marginLeft: '4px' }} />}
      </button>

      <div style={{ flex: 1 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '13px', color: '#4b5563', fontWeight: 500 }}>
          <div style={{ textAlign: 'center' }}>
            <div>{formatDate(timeBounds[0])}</div>
            <div style={{ fontSize: '11px' }}>{formatTime(timeBounds[0])}</div>
          </div>
          
          <div style={{ 
            background: '#eff6ff', color: '#2563eb', padding: '4px 12px', 
            borderRadius: '20px', fontWeight: 'bold', fontSize: '14px',
            boxShadow: 'inset 0 1px 3px rgba(0,0,0,0.05)'
          }}>
            {formatDate(currentTime)} - {formatTime(currentTime)}
          </div>

          <div style={{ textAlign: 'center' }}>
            <div>{formatDate(timeBounds[1])}</div>
            <div style={{ fontSize: '11px' }}>{formatTime(timeBounds[1])}</div>
          </div>
        </div>

        <Slider
          min={timeBounds[0]}
          max={timeBounds[1]}
          value={currentTime}
          onChange={(val) => {
            setCurrentTime(val);
            if (isPlaying) setIsPlaying(false); 
          }}
          trackStyle={{ backgroundColor: '#2563eb', height: '6px' }}
          handleStyle={{ 
            borderColor: '#2563eb', backgroundColor: '#fff', 
            height: '18px', width: '18px', marginTop: '-6px', 
            boxShadow: '0 2px 6px rgba(0,0,0,0.2)' 
          }}
          railStyle={{ backgroundColor: '#e5e7eb', height: '6px' }}
        />
      </div>
    </div>
  );
};

export default TimelineControl;