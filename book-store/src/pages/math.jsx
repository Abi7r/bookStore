import React, { useState, useEffect, useCallback } from 'react';

const MathBubbleGame = () => {
  const [bubbles, setBubbles] = useState([]);
  const [score, setScore] = useState(0);
  const [message, setMessage] = useState('Click bubbles from Lowest to Highest!');
  const [highScore, setHighScore] = useState(0);

  // Helper to generate a random math problem and its answer
  const generateProblem = useCallback(() => {
    const types = ['add', 'sub', 'mult', 'div'];
    const type = types[Math.floor(Math.random() * types.length)];
    let val1, val2, answer, text;

    switch (type) {
      case 'add':
        val1 = (Math.random() * 10).toFixed(1);
        val2 = (Math.random() * 10).toFixed(1);
        answer = parseFloat(val1) + parseFloat(val2);
        text = `${val1} + ${val2}`;
        break;
      case 'sub':
        val1 = (Math.random() * 20).toFixed(1);
        val2 = (Math.random() * 10).toFixed(1);
        answer = parseFloat(val1) - parseFloat(val2);
        text = `${val1} - ${val2}`;
        break;
      case 'mult':
        val1 = (Math.random() * 5).toFixed(1);
        val2 = [0.1, 0.5, 2, 4][Math.floor(Math.random() * 4)];
        answer = parseFloat(val1) * val2;
        text = `${val1} × ${val2}`;
        break;
      case 'div':
        answer = Math.floor(Math.random() * 10) + 1;
        val2 = [0.5, 2, 5][Math.floor(Math.random() * 3)];
        val1 = (answer * val2).toFixed(1);
        text = `${val1} ÷ ${val2}`;
        break;
      default:
        answer = 0; text = "0";
    }
    return { text, answer: parseFloat(answer.toFixed(2)), id: Math.random() };
  }, []);

  const startNewRound = useCallback(() => {
    const newBubbles = [generateProblem(), generateProblem(), generateProblem()];
    setBubbles(newBubbles);
  }, [generateProblem]);

  useEffect(() => {
    startNewRound();
  }, [startNewRound]);

  const handleBubbleClick = (clickedBubble) => {
    const sortedRemaining = [...bubbles].sort((a, b) => a.answer - b.answer);
    
    if (clickedBubble.id === sortedRemaining[0].id) {
      // Correct! Remove that bubble
      const updatedBubbles = bubbles.filter(b => b.id !== clickedBubble.id);
      setBubbles(updatedBubbles);
      
      if (updatedBubbles.length === 0) {
        setScore(s => s + 1);
        setMessage('Great job! Next round...');
        startNewRound();
      } else {
        setMessage('Correct! Next smallest?');
      }
    } else {
      // Wrong!
      if (score > highScore) setHighScore(score);
      setScore(0);
      setMessage('Wrong Order! Starting over...');
      startNewRound();
    }
  };

  return (
    <div style={{ textAlign: 'center', fontFamily: 'Arial, sans-serif', padding: '20px', backgroundColor: '#f0f8ff', borderRadius: '15px' }}>
      <h2>Math Bubble Trainer</h2>
      <p style={{ fontSize: '1.2rem', color: '#555' }}>{message}</p>
      <div style={{ marginBottom: '20px' }}>
        <strong>Score: {score}</strong> | <strong>High Score: {highScore}</strong>
      </div>
      
      <div style={{ display: 'flex', justifyContent: 'center', gap: '20px', minHeight: '150px', alignItems: 'center' }}>
        {bubbles.map((bubble) => (
          <button
            key={bubble.id}
            onClick={() => handleBubbleClick(bubble)}
            style={{
              width: '120px',
              height: '120px',
              borderRadius: '50%',
              border: 'none',
              backgroundColor: '#007bff',
              color: 'white',
              fontSize: '1.1rem',
              fontWeight: 'bold',
              cursor: 'pointer',
              boxShadow: '0 5px 15px rgba(0,0,0,0.2)',
              transition: 'transform 0.1s'
            }}
            onMouseDown={(e) => e.currentTarget.style.transform = 'scale(0.9)'}
            onMouseUp={(e) => e.currentTarget.style.transform = 'scale(1)'}
          >
            {bubble.text}
          </button>
        ))}
      </div>
      
      <div style={{ marginTop: '30px', fontSize: '0.8rem', color: '#888' }}>
        Tip: Mentally round the decimals to estimate the value quickly!
      </div>
    </div>
  );
};

export default MathBubbleGame;