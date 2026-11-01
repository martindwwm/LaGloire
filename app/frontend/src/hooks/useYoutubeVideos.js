import { useEffect, useState } from 'react';
import { apiService } from '../api/endpoints';

export function useYoutubeVideos(fallbackVideos, count = 6, isEnglish = false) {
  const [channelVideos, setChannelVideos] = useState(null);

  useEffect(() => {
    let isMounted = true;

    apiService
      .getYoutubeVideos(count)
      .then((data) => {
        if (isMounted && Array.isArray(data?.videos) && data.videos.length > 0) {
          setChannelVideos(data.videos);
        }
      })
      .catch(() => {
        // Repli sur les vidéos configurées dans i18n
      });

    return () => {
      isMounted = false;
    };
  }, [count, isEnglish]);

  const baseVideos =
    Array.isArray(channelVideos) && channelVideos.length > 0
      ? channelVideos
      : fallbackVideos;

  return baseVideos.length < count
    ? [...baseVideos, ...fallbackVideos.slice(baseVideos.length, count)]
    : baseVideos.slice(0, count);
}
