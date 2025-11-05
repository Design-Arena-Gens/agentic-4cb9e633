import { google } from 'googleapis'
import { VideoData } from './video-generator'
import { Readable } from 'stream'

const OAuth2 = google.auth.OAuth2

export async function uploadToYouTube(videoData: VideoData): Promise<string> {
  const clientId = process.env.YOUTUBE_CLIENT_ID
  const clientSecret = process.env.YOUTUBE_CLIENT_SECRET
  const refreshToken = process.env.YOUTUBE_REFRESH_TOKEN

  if (!clientId || !clientSecret || !refreshToken) {
    throw new Error('YouTube API credentials not configured')
  }

  // Create OAuth2 client
  const oauth2Client = new OAuth2(
    clientId,
    clientSecret,
    'https://developers.google.com/oauthplayground'
  )

  oauth2Client.setCredentials({
    refresh_token: refreshToken
  })

  // Create YouTube client
  const youtube = google.youtube({
    version: 'v3',
    auth: oauth2Client
  })

  try {
    // Convert buffer to readable stream
    const videoStream = Readable.from(videoData.buffer)

    // Upload video
    const response = await youtube.videos.insert({
      part: ['snippet', 'status'],
      requestBody: {
        snippet: {
          title: videoData.title,
          description: videoData.description,
          tags: videoData.tags,
          categoryId: '22', // People & Blogs
          defaultLanguage: 'en',
          defaultAudioLanguage: 'en'
        },
        status: {
          privacyStatus: 'public', // or 'private' or 'unlisted'
          selfDeclaredMadeForKids: false
        }
      },
      media: {
        body: videoStream
      }
    })

    const videoId = response.data.id
    if (!videoId) {
      throw new Error('Failed to get video ID from YouTube response')
    }

    return `https://www.youtube.com/watch?v=${videoId}`
  } catch (error: any) {
    console.error('YouTube upload error:', error)

    if (error.message?.includes('quota')) {
      throw new Error('YouTube API quota exceeded. Please try again tomorrow.')
    }

    if (error.message?.includes('authentication') || error.message?.includes('credentials')) {
      throw new Error('YouTube authentication failed. Please check your credentials.')
    }

    throw new Error(`YouTube upload failed: ${error.message || 'Unknown error'}`)
  }
}
