import { useState } from "react";
import axios from "axios";

function App() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);

  async function askQuestion() {
    if (!question.trim()) return;

    try {
      setLoading(true);
      setAnswer("");

      const response = await axios.post(
        "http://localhost:9000/chat",
        {
          question,
        }
      );

      setAnswer(response.data.answer);
    } catch (err) {
      setAnswer("❌ Error getting response");
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>📚 Berkshire RAG</h1>

      <div style={styles.chatBox}>
        {answer && (
          <div style={styles.answerBox}>
            <strong>Answer:</strong>
            <p>{answer}</p>
          </div>
        )}

        {loading && <p style={styles.loading}>Thinking...</p>}
      </div>

      <div style={styles.inputBox}>
        <input
          style={styles.input}
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="Ask something..."
        />

        <button style={styles.button} onClick={askQuestion}>
          Ask
        </button>
      </div>
    </div>
  );
}

const styles: any = {
  container: {
    maxWidth: 700,
    margin: "40px auto",
    fontFamily: "Arial",
  },

  title: {
    textAlign: "center",
    marginBottom: 20,
  },

  chatBox: {
    minHeight: 200,
    border: "1px solid #ddd",
    borderRadius: 10,
    padding: 15,
    marginBottom: 20,
    backgroundColor: "#fafafa",
  },

  answerBox: {
    background: "#e8f5e9",
    padding: 10,
    borderRadius: 8,
  },

  loading: {
    color: "gray",
  },

  inputBox: {
    display: "flex",
    gap: 10,
  },

  input: {
    flex: 1,
    padding: 10,
    borderRadius: 6,
    border: "1px solid #ccc",
  },

  button: {
    padding: "10px 20px",
    borderRadius: 6,
    border: "none",
    background: "#1976d2",
    color: "white",
    cursor: "pointer",
  },
};

export default App;