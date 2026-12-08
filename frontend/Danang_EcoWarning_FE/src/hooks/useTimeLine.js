import { useState, useEffect, useMemo, useRef } from 'react';

export const useTimeline = (allReports) => {

  const timeBounds = useMemo(() => {
    if (!allReports || allReports.length === 0) return [Date.now() - 3600000, Date.now()];
    
    const times = [];
    allReports.forEach(r => {

      const startStr = r.eventStartTime || r.createdAt || r.created_at;
      const start = new Date(startStr).getTime();
      if (!isNaN(start)) times.push(start);


      if (r.eventEndTime) {
        const end = new Date(r.eventEndTime).getTime();
        if (!isNaN(end)) times.push(end);
      }
    });

    if (times.length === 0) return [Date.now() - 3600000, Date.now()];
    

    return [Math.min(...times), Math.max(...times, Date.now())]; 
  }, [allReports]);

  const [currentTime, setCurrentTime] = useState(timeBounds[1]);
  const [isPlaying, setIsPlaying] = useState(false);
  const playInterval = useRef(null);
  const prevMaxTimeRef = useRef(timeBounds[1]); 


  useEffect(() => {
    const newMaxTime = timeBounds[1];
    const oldMaxTime = prevMaxTimeRef.current;

    if (Math.abs(currentTime - oldMaxTime) < 60000) {
      setCurrentTime(newMaxTime);
    }
    prevMaxTimeRef.current = newMaxTime;
  }, [timeBounds, currentTime]);


  const visibleReports = useMemo(() => {
    if (!allReports) return [];
    
    return allReports.filter(report => {

      const startStr = report.eventStartTime || report.createdAt || report.created_at;
      const startTime = new Date(startStr).getTime();
      

      let endTime = null;
      
      if (report.eventEndTime) {

        endTime = new Date(report.eventEndTime).getTime();
      } else if (report.incident_state === "RESOLVED") {

        const updateStr = report.updatedAt || report.updated_at || startStr;
        endTime = new Date(updateStr).getTime();
      }

      const isStarted = currentTime >= startTime;
      const isNotEndedYet = endTime === null || currentTime <= endTime;

      return isStarted && isNotEndedYet;
    });
  }, [allReports, currentTime]);


  useEffect(() => {
    if (isPlaying) {
      playInterval.current = setInterval(() => {
        setCurrentTime(prev => {
          const duration = timeBounds[1] - timeBounds[0];
          const step = duration / 100;
          
          if (prev + step >= timeBounds[1]) {
            setIsPlaying(false);
            return timeBounds[1];
          }
          return prev + step;
        });
      }, 100);
    } else {
      clearInterval(playInterval.current);
    }
    return () => clearInterval(playInterval.current);
  }, [isPlaying, timeBounds]);


  const formatTime = (ms) => {
    const d = new Date(ms);
    return `${d.getHours().toString().padStart(2, '0')}:${d.getMinutes().toString().padStart(2, '0')}`;
  };

  const formatDate = (ms) => {
    const d = new Date(ms);
    return `${d.getDate().toString().padStart(2, '0')}/${(d.getMonth() + 1).toString().padStart(2, '0')}`;
  };

  return {
    currentTime,
    setCurrentTime,
    isPlaying,
    setIsPlaying,
    visibleReports,
    timeBounds,
    formatTime,
    formatDate
  };
};