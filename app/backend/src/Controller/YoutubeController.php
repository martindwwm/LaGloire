<?php

namespace App\Controller;

use App\Service\YoutubeService;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Routing\Attribute\Route;

class YoutubeController extends AbstractController
{
    public function __construct(
        private readonly YoutubeService $youtubeService,
    ) {
    }

    #[Route('/api/live/status', name: 'api_youtube_live_status', methods: ['GET'])]
    public function liveStatus(): JsonResponse
    {
        return $this->json($this->youtubeService->getLiveStatus());
    }

    #[Route('/api/youtube/videos', name: 'api_youtube_latest_videos', methods: ['GET'])]
    public function latestVideos(Request $request): JsonResponse
    {
        $limit = max(1, min(12, $request->query->getInt('limit', 6)));
        $videos = $this->youtubeService->getLatestVideos($limit);

        return $this->json([
            'videos' => $videos,
            'count' => count($videos),
        ]);
    }
}
