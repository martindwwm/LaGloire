import { useEffect, useState } from 'react';
import { apiService } from '../api/endpoints';
import { SITE } from '../config/site';

const POLL_INTERVAL_MS = 60000;

function getFallbackLiveState() {
  if (typeof window !== 'undefined') {
    const params = new URLSearchParams(window.location.search);
    if (params.get('live') === '1') return true;
  }
  return import.meta.env.VITE_YOUTUBE_LIVE === 'true';
}

export function useYoutubeLiveStatus() {
  const [isLive, setIsLive] = useState(getFallbackLiveState);
  const [customLiveUrl, setCustomLiveUrl] = useState(null);

  useEffect(() => {
    let isMounted = true;

    const checkLiveStatus = async () => {
      try {
        const data = await apiService.getLiveStatus();
        if (isMounted && data && typeof data.isLive === 'boolean') {
          const liveNow = data.isLive || getFallbackLiveState();
          setIsLive(liveNow);
          setCustomLiveUrl(data.url || null);
        }
      } catch {
        // Garde l'état par défaut en cas d'indisponibilité réseau
      }
    };

    checkLiveStatus();
    const timer = window.setInterval(checkLiveStatus, POLL_INTERVAL_MS);

    return () => {
      isMounted = false;
      window.clearInterval(timer);
    };
  }, []);

  const defaultUrl = isLive ? `${SITE.youtubeUrl}/live` : `${SITE.youtubeUrl}/streams`;

  return {
    isLive,
    liveUrl: customLiveUrl || defaultUrl,
  };
}
