import { NextRequest, NextResponse } from 'next/server'
import { generateVideoContent } from '@/lib/video-generator'
import { uploadToYouTube } from '@/lib/youtube-uploader'

export async function POST(request: NextRequest) {
  try {
    const { topic } = await request.json()

    if (!topic) {
      return NextResponse.json(
        { error: 'Topic is required' },
        { status: 400 }
      )
    }

    // Check for required environment variables
    if (!process.env.YOUTUBE_CLIENT_ID || !process.env.YOUTUBE_CLIENT_SECRET || !process.env.YOUTUBE_REFRESH_TOKEN) {
      return NextResponse.json(
        { error: 'YouTube API credentials not configured. Please set YOUTUBE_CLIENT_ID, YOUTUBE_CLIENT_SECRET, and YOUTUBE_REFRESH_TOKEN environment variables.' },
        { status: 500 }
      )
    }

    // Generate video content
    const videoData = await generateVideoContent(topic)

    // Upload to YouTube
    const videoUrl = await uploadToYouTube(videoData)

    return NextResponse.json({
      success: true,
      videoUrl,
      message: 'Video generated and uploaded successfully'
    })
  } catch (error: any) {
    console.error('Error in generate-video API:', error)
    return NextResponse.json(
      { error: error.message || 'Failed to generate and upload video' },
      { status: 500 }
    )
  }
}
