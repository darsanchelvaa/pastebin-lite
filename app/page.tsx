'use client';

import { useState } from 'react';

export default function Home() {
  const [content, setContent] = useState('');
  const [ttlSeconds, setTtlSeconds] = useState('3600'); // 1 hour default
  const [maxViews, setMaxViews] = useState('');
  const [createdPaste, setCreatedPaste] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      const response = await fetch('/api/pastes', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          content: content.trim(),
          ttl_seconds: ttlSeconds ? parseInt(ttlSeconds) : undefined,
          max_views: maxViews ? parseInt(maxViews) : undefined,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to create paste');
      }

      setCreatedPaste(data);
      setContent(''); // Clear form
      
    } catch (err: any) {
      setError(err.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    alert('Copied to clipboard!');
  };

  return (
    <div style={styles.container}>
      {/* Header */}
      <header style={styles.header}>
        <h1 style={styles.title}>📝 Pastebin Lite</h1>
        <p style={styles.subtitle}>
          Share text snippets easily. They expire automatically.
        </p>
      </header>

      <div style={styles.main}>
        {/* Left Column - Create Form */}
        <div style={styles.formContainer}>
          <h2 style={styles.formTitle}>Create New Paste</h2>
          
          {error && (
            <div style={styles.errorBox}>
              <p style={styles.errorText}>❌ {error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} style={styles.form}>
            <div style={styles.formGroup}>
              <label htmlFor="content" style={styles.label}>
                Your Text *
              </label>
              <textarea
                id="content"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Paste your text, code, or message here..."
                style={styles.textarea}
                rows={10}
                required
              />
            </div>

            <div style={styles.optionsRow}>
              <div style={styles.optionGroup}>
                <label htmlFor="ttl" style={styles.label}>
                  ⏰ Expires After (seconds)
                </label>
                <input
                  id="ttl"
                  type="number"
                  value={ttlSeconds}
                  onChange={(e) => setTtlSeconds(e.target.value)}
                  placeholder="3600 = 1 hour"
                  style={styles.input}
                  min="1"
                />
                <div style={styles.hint}>
                  Common: 300 (5min), 3600 (1hr), 86400 (1 day)
                </div>
              </div>

              <div style={styles.optionGroup}>
                <label htmlFor="views" style={styles.label}>
                  👁️ Maximum Views
                </label>
                <input
                  id="views"
                  type="number"
                  value={maxViews}
                  onChange={(e) => setMaxViews(e.target.value)}
                  placeholder="Unlimited if empty"
                  style={styles.input}
                  min="1"
                />
                <div style={styles.hint}>
                  Paste self-destructs after this many views
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading || !content.trim()}
              style={{
                ...styles.submitButton,
                opacity: loading || !content.trim() ? 0.7 : 1,
                cursor: loading || !content.trim() ? 'not-allowed' : 'pointer',
              }}
            >
              {loading ? 'Creating...' : '✨ Create Paste'}
            </button>
          </form>
        </div>

        {/* Right Column - Results/Info */}
        <div style={styles.sidebar}>
          {createdPaste ? (
            <div style={styles.resultBox}>
              <h3 style={styles.resultTitle}>✅ Paste Created Successfully!</h3>
              
              <div style={styles.resultInfo}>
                <div style={styles.resultItem}>
                  <span style={styles.resultLabel}>URL:</span>
                  <a 
                    href={createdPaste.url} 
                    style={styles.resultLink}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {createdPaste.url}
                  </a>
                </div>
                
                <div style={styles.resultItem}>
                  <span style={styles.resultLabel}>ID:</span>
                  <code style={styles.resultCode}>{createdPaste.id}</code>
                </div>
                
                {createdPaste.expiresAt && (
                  <div style={styles.resultItem}>
                    <span style={styles.resultLabel}>Expires:</span>
                    <span>
                      {new Date(createdPaste.expiresAt).toLocaleString()}
                    </span>
                  </div>
                )}
              </div>

              <div style={styles.buttonGroup}>
                <button
                  onClick={() => copyToClipboard(createdPaste.url)}
                  style={styles.copyButton}
                >
                  📋 Copy URL
                </button>
                
                <button
                  onClick={() => window.open(createdPaste.url, '_blank')}
                  style={styles.viewButton}
                >
                  👀 View Paste
                </button>
                
                <button
                  onClick={() => setCreatedPaste(null)}
                  style={styles.newButton}
                >
                  🆕 Create Another
                </button>
              </div>
            </div>
          ) : (
            <div style={styles.infoBox}>
              <h3 style={styles.infoTitle}>ℹ️ How It Works</h3>
              
              <ul style={styles.infoList}>
                <li>1. Enter your text above</li>
                <li>2. Set expiration (optional)</li>
                <li>3. Set view limit (optional)</li>
                <li>4. Get a unique URL</li>
                <li>5. Share with anyone</li>
                <li>6. It auto-deletes when expired</li>
              </ul>
              
              <div style={styles.features}>
                <h4>✨ Features:</h4>
                <div style={styles.featureGrid}>
                  <div style={styles.featureItem}>🔒 No account needed</div>
                  <div style={styles.featureItem}>⏰ Auto-expiration</div>
                  <div style={styles.featureItem}>👁️ View limits</div>
                  <div style={styles.featureItem}>📱 Mobile friendly</div>
                  <div style={styles.featureItem}>🚀 Fast & simple</div>
                  <div style={styles.featureItem}>🔗 Unique URLs</div>
                </div>
              </div>
              
              <div style={styles.tryExample}>
                <h4>🎯 Try an example:</h4>
                <button
                  onClick={() => {
                    setContent(`# Welcome to Pastebin Lite!

This is a sample paste with markdown.

## Features:
✅ Auto-expiration
✅ View limits  
✅ No registration
✅ Simple sharing

## Code Example:
\`\`\`javascript
function helloWorld() {
  console.log("Hello from Pastebin Lite!");
  return "Success! 🎉";
}
\`\`\`

Enjoy!`);
                    setTtlSeconds('300');
                    setMaxViews('5');
                  }}
                  style={styles.exampleButton}
                >
                  Load Example
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Footer */}
      <footer style={styles.footer}>
        <p>
          Built with Next.js •{' '}
          <a 
            href="/api/healthz" 
            style={styles.footerLink}
            target="_blank"
          >
            API Status
          </a>
          {' • '}
          <a 
            href="https://github.com" 
            style={styles.footerLink}
            target="_blank"
          >
            View Source
          </a>
        </p>
        <p style={styles.footerNote}>
          Note: Data is stored in memory and clears on server restart.
        </p>
      </footer>
    </div>
  );
}

// Styles
const styles = {
  container: {
    minHeight: '100vh',
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    padding: '20px',
    fontFamily: 'Arial, sans-serif',
  },
  header: {
    textAlign: 'center' as const,
    color: 'white',
    marginBottom: '40px',
  },
  title: {
    fontSize: '48px',
    marginBottom: '10px',
    textShadow: '2px 2px 4px rgba(0,0,0,0.3)',
  },
  subtitle: {
    fontSize: '18px',
    opacity: 0.9,
    maxWidth: '600px',
    margin: '0 auto',
  },
  main: {
    display: 'flex' as const,
    flexWrap: 'wrap' as const,
    gap: '30px',
    maxWidth: '1200px',
    margin: '0 auto',
  },
  formContainer: {
    flex: '1',
    minWidth: '300px',
    background: 'white',
    borderRadius: '15px',
    padding: '30px',
    boxShadow: '0 10px 40px rgba(0,0,0,0.2)',
  },
  formTitle: {
    fontSize: '24px',
    marginBottom: '25px',
    color: '#333',
  },
  errorBox: {
    background: '#ffebee',
    border: '1px solid #ffcdd2',
    borderRadius: '5px',
    padding: '15px',
    marginBottom: '20px',
  },
  errorText: {
    color: '#d32f2f',
    margin: 0,
  },
  form: {
    display: 'flex' as const,
    flexDirection: 'column' as const,
    gap: '25px',
  },
  formGroup: {
    display: 'flex' as const,
    flexDirection: 'column' as const,
    gap: '10px',
  },
  label: {
    fontSize: '14px',
    fontWeight: 'bold' as const,
    color: '#555',
  },
  textarea: {
    width: '100%',
    padding: '15px',
    border: '2px solid #e0e0e0',
    borderRadius: '8px',
    fontSize: '16px',
    fontFamily: "'Courier New', monospace",
    resize: 'vertical' as const,
    minHeight: '200px',
  },
  optionsRow: {
    display: 'flex' as const,
    gap: '20px',
    flexWrap: 'wrap' as const,
  },
  optionGroup: {
    flex: '1',
    minWidth: '200px',
  },
  input: {
    width: '100%',
    padding: '12px',
    border: '2px solid #e0e0e0',
    borderRadius: '8px',
    fontSize: '16px',
  },
  hint: {
    fontSize: '12px',
    color: '#888',
    marginTop: '5px',
  },
  submitButton: {
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: 'white',
    border: 'none',
    padding: '16px',
    borderRadius: '8px',
    fontSize: '18px',
    fontWeight: 'bold' as const,
    cursor: 'pointer',
    transition: 'transform 0.2s',
  },
  sidebar: {
    flex: '1',
    minWidth: '300px',
  },
  resultBox: {
    background: 'white',
    borderRadius: '15px',
    padding: '30px',
    boxShadow: '0 10px 40px rgba(0,0,0,0.2)',
  },
  resultTitle: {
    fontSize: '20px',
    marginBottom: '20px',
    color: '#4CAF50',
  },
  resultInfo: {
    display: 'flex' as const,
    flexDirection: 'column' as const,
    gap: '15px',
    marginBottom: '25px',
  },
  resultItem: {
    display: 'flex' as const,
    flexDirection: 'column' as const,
    gap: '5px',
  },
  resultLabel: {
    fontSize: '14px',
    fontWeight: 'bold' as const,
    color: '#666',
  },
  resultLink: {
    color: '#667eea',
    textDecoration: 'none',
    wordBreak: 'break-all' as const,
    fontSize: '14px',
  },
  resultCode: {
    background: '#f5f5f5',
    padding: '8px',
    borderRadius: '4px',
    fontSize: '14px',
    fontFamily: 'monospace',
  },
  buttonGroup: {
    display: 'flex' as const,
    flexDirection: 'column' as const,
    gap: '10px',
  },
  copyButton: {
    background: '#2196F3',
    color: 'white',
    border: 'none',
    padding: '12px',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '16px',
  },
  viewButton: {
    background: '#4CAF50',
    color: 'white',
    border: 'none',
    padding: '12px',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '16px',
  },
  newButton: {
    background: '#FF9800',
    color: 'white',
    border: 'none',
    padding: '12px',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '16px',
  },
  infoBox: {
    background: 'rgba(255, 255, 255, 0.9)',
    borderRadius: '15px',
    padding: '30px',
    boxShadow: '0 10px 40px rgba(0,0,0,0.1)',
    color: '#333',
  },
  infoTitle: {
    fontSize: '20px',
    marginBottom: '20px',
    color: '#333',
  },
  infoList: {
    listStyle: 'none' as const,
    padding: 0,
    marginBottom: '25px',
  },
  infoListLi: {
    marginBottom: '10px',
    paddingLeft: '20px',
    position: 'relative' as const,
  },
  features: {
    marginBottom: '25px',
  },
  featureGrid: {
    display: 'grid' as const,
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: '10px',
    marginTop: '10px',
  },
  featureItem: {
    background: 'rgba(102, 126, 234, 0.1)',
    padding: '8px',
    borderRadius: '4px',
    fontSize: '14px',
  },
  tryExample: {
    marginTop: '25px',
  },
  exampleButton: {
    background: 'transparent',
    color: '#667eea',
    border: '2px solid #667eea',
    padding: '10px 20px',
    borderRadius: '6px',
    cursor: 'pointer',
    fontSize: '14px',
    marginTop: '10px',
  },
  footer: {
    textAlign: 'center' as const,
    color: 'white',
    marginTop: '50px',
    paddingTop: '20px',
    borderTop: '1px solid rgba(255,255,255,0.2)',
  },
  footerLink: {
    color: 'white',
    textDecoration: 'none',
  },
  footerNote: {
    fontSize: '12px',
    opacity: 0.7,
    marginTop: '10px',
  },
};