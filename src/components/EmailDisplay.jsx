import React from 'react';
import { Copy, Check } from 'lucide-react';
import { motion } from 'framer-motion';

const EmailDisplay = ({ content }) => {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = async () => {
    try {
      const blobHtml = new Blob([content], { type: 'text/html' });
      
      const tempDiv = document.createElement('div');
      tempDiv.innerHTML = content;
      const text = tempDiv.innerText || tempDiv.textContent || "";
      const blobText = new Blob([text], { type: 'text/plain' });

      const data = [new ClipboardItem({
        ["text/html"]: blobHtml,
        ["text/plain"]: blobText,
      })];

      await navigator.clipboard.write(data);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy formatted text: ', err);
      try {
        const tempDiv = document.createElement('div');
        tempDiv.innerHTML = content;
        const text = tempDiv.innerText || tempDiv.textContent || "";
        await navigator.clipboard.writeText(text);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch (fallbackErr) {
        console.error('Copy failed:', fallbackErr);
      }
    }
  };

  if (!content) return null;

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="glass-panel"
      style={{ padding: '2rem', width: '100%', maxWidth: '600px', position: 'relative' }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <h3 style={{ fontSize: '1.25rem', fontWeight: '600', color: 'var(--text-primary)' }}>Generated Email</h3>
        <button 
          onClick={handleCopy}
          className="btn-secondary"
          style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}
        >
          {copied ? <Check size={16} color="var(--accent-primary)" /> : <Copy size={16} />}
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
      
      <div 
        className="fade-in"
        style={{ 
          background: 'white', 
          padding: '1.5rem', 
          borderRadius: 'var(--radius-md)', 
          color: '#333',
          lineHeight: '1.6',
          maxHeight: '500px',
          overflowY: 'auto',
          boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.05)'
        }}
      >
        <div dangerouslySetInnerHTML={{ __html: content }} />
        {/* Blinking cursor effect at the end of content could be added here if we were rendering plain text, 
            but for HTML it's trickier. Instead, we rely on the streaming update visual. */}
      </div>
    </motion.div>
  );
};

export default EmailDisplay;
