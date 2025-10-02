import React, { useState } from 'react';
import axios from 'axios';

const ChatBot = () => {
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');

  const env_dev = 'http://127.0.0.1:8000/api/chatbot/';
  const env_prod = 'https://portfolio-backend-874u.onrender.com/api/chatbot/';

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post(env_prod, 
                                    { question },
                                    {headers: {'Content-Type': 'application/json'}}
                                  );
      setAnswer(res.data.answer);
    } catch (err) {
      setAnswer('Error during getting answer.');
    }
  };

  return (
    <div style={{ marginTop: '2rem' }}>
      <h2>Спроси меня что-нибудь!</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Example: Where have you studied?"
        />
        <button type="submit">Ask me:</button>
      </form>
      {answer && <p><strong>Answer:</strong> {answer}</p>}
    </div>
  );
};

export default ChatBot;

