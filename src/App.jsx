import React, { useState } from 'react';
import axios from 'axios';
import EmailForm from './components/EmailForm';
import EmailDisplay from './components/EmailDisplay';
import { Sparkles } from 'lucide-react';

function App() {
  const [topic, setTopic] = useState('');
  const [tone, setTone] = useState('');
  const [generatedEmail, setGeneratedEmail] = useState('');
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    setLoading(true);
    setGeneratedEmail(''); // Clear previous email
    try {
      const response = await fetch('http://localhost:8000/generate-email', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ topic, tone }),
      });

      if (!response.ok) {
        throw new Error('Network response was not ok');
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const chunk = decoder.decode(value, { stream: true });
        setGeneratedEmail((prev) => prev + chunk);
      }
    } catch (error) {
      console.error("Error generating email:", error);
      alert("Failed to generate email. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ 
      minHeight: '100vh', 
      padding: '2rem', 
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: 'center',
      gap: '3rem'
    }}>
      <header style={{ textAlign: 'center' }}>
        <div style={{ 
          display: 'inline-flex', 
          alignItems: 'center', 
          gap: '0.75rem', 
          marginBottom: '0.5rem' 
        }}>
          <Sparkles size={32} color="var(--accent-primary)" />
          <h1 style={{ 
            fontSize: '2.5rem', 
            fontWeight: '800', 
            letterSpacing: '-0.05em' 
          }}>
            Email<span style={{ color: 'var(--accent-primary)' }}>Builder</span>
          </h1>
        </div>
        <p style={{ color: 'var(--text-secondary)' }}>AI-powered email generation for professionals</p>
      </header>

      <main style={{ 
        width: '100%', 
        maxWidth: '1200px', 
        display: 'flex', 
        flexWrap: 'wrap', 
        justifyContent: 'center', 
        gap: '2rem',
        alignItems: 'flex-start'
      }}>
        <EmailForm 
          topic={topic} 
          setTopic={setTopic} 
          tone={tone} 
          setTone={setTone} 
          onGenerate={handleGenerate}
          loading={loading}
        />
        
        {generatedEmail && (
          <EmailDisplay content={generatedEmail} />
        )}
      </main>
    </div>
  );
}

export default App;
