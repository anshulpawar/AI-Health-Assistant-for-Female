import React, { useEffect, useState } from 'react';
import './AICycleChecker.css';

const RESPONSES = {
  'My period is late 😟':
    'A late period can happen from stress, travel, sleep shifts, or hormone changes. If this repeats for 3 cycles, check in with a gynecologist 👩‍⚕️',
  'I\'m spotting between periods 🩸':
    'Light spotting can appear around ovulation or hormonal changes. If spotting becomes frequent or heavy, it is best to get medical advice 💜',
  'My cycle is very irregular 🔄':
    'Irregular cycles are common for some months, especially with stress or major routine changes. Track at least 3 cycles, then consult a doctor if patterns stay unpredictable 🗓️',
  'I have very heavy bleeding 💧':
    'Heavy bleeding deserves attention. If you soak pads/tampons quickly or feel dizzy, please seek urgent medical support and schedule a gynecology visit 🩺',
  'I have very painful cramps 😣':
    'Painful cramps can be common, but severe pain that interrupts daily life should be evaluated. A clinician can rule out conditions like endometriosis or fibroids 💡',
  'I skipped a period 📅':
    'Skipping one period can happen with stress, weight changes, or illness. If you skip more than one cycle and are not pregnant, speak with your doctor for guidance 🌸',
};

const QUESTIONS = Object.keys(RESPONSES);

function AICycleChecker() {
  const [selectedQuestion, setSelectedQuestion] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [response, setResponse] = useState('');
  const [pressedChip, setPressedChip] = useState('');

  useEffect(() => {
    if (!selectedQuestion) {
      return;
    }

    setIsTyping(true);
    setResponse('');

    const typingTimer = setTimeout(() => {
      setIsTyping(false);
      setResponse(RESPONSES[selectedQuestion]);
    }, 1000);

    return () => clearTimeout(typingTimer);
  }, [selectedQuestion]);

  const handleQuestionClick = (question) => {
    setSelectedQuestion(question);
    setPressedChip(question);
    setTimeout(() => setPressedChip(''), 160);
  };

  return (
    <section className="ai-cycle-checker tracker-soft-card" aria-label="AI cycle irregularity checker">
      <header className="ai-header">
        <div className="ai-avatar" aria-hidden="true">🌸</div>
        <div>
          <h3>Is My Cycle Normal? 🤖💜</h3>
          <p>A gentle AI guide for common cycle concerns.</p>
        </div>
      </header>

      <div className="ai-question-grid">
        {QUESTIONS.map((question) => (
          <button
            key={question}
            type="button"
            className={[
              'ai-question-chip',
              selectedQuestion === question ? 'selected' : '',
              pressedChip === question ? 'pressed' : '',
            ]
              .filter(Boolean)
              .join(' ')}
            onClick={() => handleQuestionClick(question)}
          >
            {question}
          </button>
        ))}
      </div>

      <div className="ai-response-area">
        {!selectedQuestion && (
          <p className="ai-hint">Tap a question to get a supportive AI response.</p>
        )}

        {isTyping && (
          <div className="typing-bubble" aria-live="polite">
            <span className="typing-dot" />
            <span className="typing-dot" />
            <span className="typing-dot" />
          </div>
        )}

        {!isTyping && response && (
          <article className="ai-response-bubble" aria-live="polite">
            <p>{response}</p>
          </article>
        )}
      </div>

      <button type="button" className="ai-depth-button">
        Talk to AI in depth 💬
      </button>
    </section>
  );
}

export default AICycleChecker;
