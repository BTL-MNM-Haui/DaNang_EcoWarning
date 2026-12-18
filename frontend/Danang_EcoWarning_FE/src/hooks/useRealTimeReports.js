import { useEffect, useRef, useState } from 'react';
import { Client } from '@stomp/stompjs';
import SockJS from 'sockjs-client';

export const useRealTimeReports = (initialReports) => {
  const [reports, setReports] = useState(initialReports || []);
  const clientRef = useRef(null);

  useEffect(() => {
    if (initialReports) setReports(initialReports);
  }, [initialReports]);

  useEffect(() => {
    const client = new Client({
      webSocketFactory: () => new SockJS('http://localhost:8083/ws-reports'), 
      reconnectDelay: 5000, 
      onConnect: () => {
        console.log('✅ WebSocket đã kết nối!');
        
        client.subscribe('/topic/reports', (message) => {
          if (message.body) {
            const newReport = JSON.parse(message.body);
            console.log('🔥 Có báo cáo mới real-time:', newReport);

            setReports((prev) => {
              if (prev.some(r => r.id === newReport.id)) return prev;
              return [newReport, ...prev]; 
            });
          }
        });
      },
      onStompError: (frame) => {
        console.error('Lỗi STOMP: ', frame.headers['message']);
      },
    });

    client.activate();
    clientRef.current = client;

    return () => {
      if (clientRef.current) clientRef.current.deactivate();
    };
  }, []);

  return reports;
};