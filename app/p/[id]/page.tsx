'use client'; // ← ADD THIS LINE

import { useState, useEffect } from 'react'; // ← ADD THIS IMPORT

async function getPasteData(id: string) {
  try {
    console.log('📡 Fetching paste data for ID:', id);
    
    const res = await fetch(`http://localhost:3000/api/pastes/${id}`, {
      cache: 'no-store',
      headers: {
        'Content-Type': 'application/json'
      }
    });
    
    console.log('API Response status:', res.status);
    
    if (!res.ok) {
      console.log('❌ API returned error:', res.status);
      return null;
    }
    
    const data = await res.json();
    console.log('✅ API data received:', data);
    return data;
    
  } catch (error) {
    console.error('💥 Fetch error:', error);
    return null;
  }
}

export default function PastePage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const [pasteData, setPasteData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [id, setId] = useState<string>('');
  
  useEffect(() => {
    // Get ID from params
    params.then(async (resolvedParams) => {
      const pasteId = resolvedParams.id;
      setId(pasteId);
      console.log('🌐 Page loading for ID:', pasteId);
      
      // Fetch paste data
      const data = await getPasteData(pasteId);
      console.log('📦 Paste data:', data);
      setPasteData(data);
      setLoading(false);
    });
  }, [params]);
  
  // Loading state
  if (loading) {
    return (
      <div style={{ 
        maxWidth: '600px', 
        margin: '50px auto', 
        padding: '30px',
        fontFamily: 'Arial, sans-serif',
        textAlign: 'center'
      }}>
        <h1>Loading paste...</h1>
        <p>Please wait while we fetch your paste.</p>
      </div>
    );
  }
  
  // If no data, show 404
  if (!pasteData) {
    return (
      <div style={{ 
        maxWidth: '600px', 
        margin: '50px auto', 
        padding: '30px',
        fontFamily: 'Arial, sans-serif',
        textAlign: 'center',
        border: '2px solid #ff6b6b',
        borderRadius: '10px',
        background: '#fff5f5'
      }}>
        <h1 style={{ color: '#d32f2f' }}>⚠️ Paste Not Found</h1>
        <p style={{ fontSize: '18px', margin: '20px 0' }}>
          The paste with ID <code style={{ background: '#eee', padding: '2px 5px' }}>{id}</code> was not found.
        </p>
        <p>It may have:</p>
        <ul style={{ textAlign: 'left', display: 'inline-block', margin: '15px 0' }}>
          <li>Expired (time limit reached)</li>
          <li>Reached its view limit</li>
          <li>Been deleted</li>
        </ul>
        <div style={{ marginTop: '25px' }}>
          <a 
            href="/" 
            style={{
              display: 'inline-block',
              background: '#4a90e2',
              color: 'white',
              padding: '10px 20px',
              borderRadius: '5px',
              textDecoration: 'none',
              fontSize: '16px'
            }}
          >
            ← Create New Paste
          </a>
        </div>
      </div>
    );
  }
  
  // Calculate time remaining
  const now = Date.now();
  const timeRemaining = pasteData.expiresAt 
    ? Math.max(0, Math.floor((pasteData.expiresAt - now) / 1000))
    : null;
  
  // Format date
  const createdDate = new Date(pasteData.createdAt);
  const formattedDate = createdDate.toLocaleString();
  
  // Copy functions
  const copyText = () => {
    navigator.clipboard.writeText(pasteData.content)
      .then(() => {
        alert('Text copied to clipboard!');
      })
      .catch(err => {
        console.error('Copy failed:', err);
        alert('Copy failed. Please try again.');
      });
  };
  
  const copyApiUrl = () => {
    const apiUrl = `http://localhost:3000/api/pastes/${id}`;
    navigator.clipboard.writeText(apiUrl)
      .then(() => {
        alert('API URL copied to clipboard!');
      })
      .catch(err => {
        console.error('Copy failed:', err);
        alert('Copy failed. Please try again.');
      });
  };
  
  return (
    <div style={{ 
      maxWidth: '800px', 
      margin: '0 auto', 
      padding: '20px',
      fontFamily: 'Arial, sans-serif',
      minHeight: '100vh'
    }}>
      {/* Header */}
      <header style={{ marginBottom: '30px' }}>
        <h1 style={{ 
          color: '#333', 
          marginBottom: '10px',
          borderBottom: '3px solid #4a90e2',
          paddingBottom: '10px'
        }}>
          📝 Paste #{id.slice(0, 8)}
        </h1>
      </header>
      
      {/* Info Box */}
      <div style={{ 
        background: '#f8f9fa', 
        padding: '20px',
        borderRadius: '8px',
        marginBottom: '25px',
        border: '1px solid #e9ecef'
      }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px' }}>
          <div>
            <strong style={{ display: 'block', color: '#666', fontSize: '14px' }}>Created</strong>
            <span style={{ fontSize: '16px' }}>{formattedDate}</span>
          </div>
          
          {timeRemaining !== null && (
            <div>
              <strong style={{ display: 'block', color: '#666', fontSize: '14px' }}>Expires in</strong>
              <span style={{ 
                fontSize: '16px',
                color: timeRemaining < 60 ? '#d32f2f' : '#2e7d32'
              }}>
                {timeRemaining > 60 
                  ? `${Math.floor(timeRemaining / 60)} minutes` 
                  : `${timeRemaining} seconds`}
              </span>
            </div>
          )}
          
          {pasteData.remainingViews !== null && (
            <div>
              <strong style={{ display: 'block', color: '#666', fontSize: '14px' }}>Views</strong>
              <span style={{ fontSize: '16px' }}>
                {pasteData.viewCount} / {pasteData.remainingViews}
              </span>
            </div>
          )}
        </div>
      </div>
      
      {/* Content Box */}
      <div style={{
        background: 'white',
        border: '1px solid #ddd',
        borderRadius: '8px',
        padding: '25px',
        marginBottom: '25px',
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
      }}>
        <pre style={{
          margin: 0,
          whiteSpace: 'pre-wrap',
          wordBreak: 'break-word',
          fontSize: '15px',
          lineHeight: '1.6',
          fontFamily: "'Courier New', Consolas, Monaco, monospace",
          color: '#333'
        }}>
          {pasteData.content}
        </pre>
      </div>
      
      {/* Actions */}
      <div style={{ 
        display: 'flex', 
        gap: '15px',
        flexWrap: 'wrap',
        alignItems: 'center'
      }}>
        <button 
          onClick={copyText}
          style={{
            background: '#4a90e2',
            color: 'white',
            border: 'none',
            padding: '12px 24px',
            borderRadius: '6px',
            cursor: 'pointer',
            fontSize: '16px',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}
        >
          📋 Copy Text
        </button>
        
        <button 
          onClick={copyApiUrl}
          style={{
            background: '#6c757d',
            color: 'white',
            border: 'none',
            padding: '12px 24px',
            borderRadius: '6px',
            cursor: 'pointer',
            fontSize: '16px'
          }}
        >
          🔗 Copy API URL
        </button>
        
        <a 
          href="/" 
          style={{
            color: '#4a90e2',
            textDecoration: 'none',
            fontSize: '16px',
            marginLeft: 'auto'
          }}
        >
          Create Another Paste →
        </a>
      </div>
      
      {/* Footer */}
      <footer style={{ 
        marginTop: '40px', 
        paddingTop: '20px',
        borderTop: '1px solid #eee',
        color: '#666',
        fontSize: '14px',
        textAlign: 'center'
      }}>
        <p>Pastebin Lite • ID: {id}</p>
      </footer>
    </div>
  );
}