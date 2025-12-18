import React from 'react';
import { Send, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';

const EmailForm = ({ topic, setTopic, tone, setTone, onGenerate, loading }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-panel p-6 md:p-8 w-full max-w-md"
      style={{ padding: '2rem' }}
    >
      <h2 style={{ fontSize: '1.5rem', fontWeight: '700', marginBottom: '1.5rem', background: 'var(--accent-gradient)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
        Compose Email
      </h2>
      
      <div style={{ marginBottom: '1.5rem' }}>
        <label style={{ display: 'block', color: 'var(--text-secondary)', marginBottom: '0.5rem', fontSize: '0.875rem' }}>
          Topic
        </label>
        <input
          type="text"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          placeholder="e.g., Launch of new coffee flavor"
        />
      </div>

      <div style={{ marginBottom: '2rem' }}>
        <label style={{ display: 'block', color: 'var(--text-secondary)', marginBottom: '0.5rem', fontSize: '0.875rem' }}>
          Tone
        </label>
        <select
          value={tone}
          onChange={(e) => setTone(e.target.value)}
          style={{
            width: '100%',
            padding: '0.75rem 1rem',
            background: 'var(--bg-secondary)',
            border: '1px solid var(--glass-border)',
            color: 'var(--text-primary)',
            borderRadius: 'var(--radius-md)',
            appearance: 'none',
            cursor: 'pointer'
          }}
        >
          <option value="" disabled>Select a tone</option>
          <option value="Professional">Professional</option>
          <option value="Friendly">Friendly</option>
          <option value="Urgent">Urgent</option>
          <option value="Persuasive">Persuasive</option>
          <option value="Casual">Casual</option>
        </select>
      </div>

      <button 
        onClick={onGenerate}
        disabled={loading || !topic || !tone}
        className="btn-primary"
        style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}
      >
        {loading ? (
          <>
            <Loader2 className="animate-spin" size={20} />
            Generating...
          </>
        ) : (
          <>
            <Send size={20} />
            Generate Email
          </>
        )}
      </button>
    </motion.div>
  );
};

export default EmailForm;
