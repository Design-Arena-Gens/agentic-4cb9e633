'use client'

import { useState } from 'react'

export default function Home() {
  const [topic, setTopic] = useState('')
  const [loading, setLoading] = useState(false)
  const [status, setStatus] = useState('')
  const [videoUrl, setVideoUrl] = useState('')
  const [error, setError] = useState('')

  const handleGenerate = async () => {
    if (!topic.trim()) {
      setError('Please enter a video topic')
      return
    }

    setLoading(true)
    setStatus('Generating video...')
    setError('')
    setVideoUrl('')

    try {
      const response = await fetch('/api/generate-video', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ topic })
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.error || 'Failed to generate video')
      }

      setStatus('Video generated and uploaded successfully!')
      setVideoUrl(data.videoUrl)
    } catch (err: any) {
      setError(err.message)
      setStatus('')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
    }}>
      <div style={{
        background: 'white',
        borderRadius: '20px',
        padding: '40px',
        maxWidth: '600px',
        width: '100%',
        boxShadow: '0 20px 60px rgba(0,0,0,0.3)'
      }}>
        <h1 style={{
          fontSize: '32px',
          fontWeight: 'bold',
          marginBottom: '10px',
          color: '#1a1a1a',
          textAlign: 'center'
        }}>
          🎥 YouTube Video Agent
        </h1>
        <p style={{
          color: '#666',
          textAlign: 'center',
          marginBottom: '30px'
        }}>
          AI-powered video generation and automatic YouTube upload
        </p>

        <div style={{ marginBottom: '20px' }}>
          <label style={{
            display: 'block',
            marginBottom: '8px',
            fontWeight: '600',
            color: '#333'
          }}>
            Video Topic
          </label>
          <input
            type="text"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="e.g., 10 Amazing Facts About Space"
            disabled={loading}
            style={{
              width: '100%',
              padding: '12px',
              fontSize: '16px',
              border: '2px solid #e0e0e0',
              borderRadius: '10px',
              boxSizing: 'border-box',
              outline: 'none',
              transition: 'border-color 0.3s'
            }}
            onFocus={(e) => e.target.style.borderColor = '#667eea'}
            onBlur={(e) => e.target.style.borderColor = '#e0e0e0'}
          />
        </div>

        <button
          onClick={handleGenerate}
          disabled={loading}
          style={{
            width: '100%',
            padding: '14px',
            fontSize: '18px',
            fontWeight: 'bold',
            color: 'white',
            background: loading ? '#ccc' : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            border: 'none',
            borderRadius: '10px',
            cursor: loading ? 'not-allowed' : 'pointer',
            transition: 'transform 0.2s',
            marginBottom: '20px'
          }}
          onMouseEnter={(e) => !loading && (e.currentTarget.style.transform = 'scale(1.02)')}
          onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
        >
          {loading ? 'Generating...' : 'Generate & Upload Video'}
        </button>

        {status && (
          <div style={{
            padding: '12px',
            background: '#d4edda',
            border: '1px solid #c3e6cb',
            borderRadius: '8px',
            color: '#155724',
            marginBottom: '15px'
          }}>
            {status}
          </div>
        )}

        {error && (
          <div style={{
            padding: '12px',
            background: '#f8d7da',
            border: '1px solid #f5c6cb',
            borderRadius: '8px',
            color: '#721c24',
            marginBottom: '15px'
          }}>
            {error}
          </div>
        )}

        {videoUrl && (
          <div style={{
            padding: '15px',
            background: '#f8f9fa',
            borderRadius: '8px',
            marginTop: '15px'
          }}>
            <p style={{ fontWeight: 'bold', marginBottom: '8px', color: '#333' }}>
              Video URL:
            </p>
            <a
              href={videoUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: '#667eea',
                wordBreak: 'break-all',
                textDecoration: 'none'
              }}
            >
              {videoUrl}
            </a>
          </div>
        )}

        <div style={{
          marginTop: '30px',
          padding: '15px',
          background: '#fff9e6',
          borderRadius: '8px',
          fontSize: '14px',
          color: '#856404'
        }}>
          <strong>⚙️ Setup Required:</strong>
          <ul style={{ marginTop: '8px', paddingLeft: '20px' }}>
            <li>YOUTUBE_CLIENT_ID</li>
            <li>YOUTUBE_CLIENT_SECRET</li>
            <li>YOUTUBE_REFRESH_TOKEN</li>
            <li>OPENAI_API_KEY (optional, for AI content)</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
