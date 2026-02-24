import React, { useState } from "react";

function App() {
  const [fileName, setFileName] = useState("");
  const [content, setContent] = useState("");
  const [question, setQuestion] = useState("");
  const [documentId, setDocumentId] = useState("");
  const [answer, setAnswer] = useState("");

  const uploadDocument = async () => {
    const response = await fetch("http://localhost:5205/api/Documents/upload", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        fileName: fileName,
        content: content
      })
    });

    const data = await response.json();
    setDocumentId(data.id);
    alert("Document uploaded successfully!");
  };

  const askQuestion = async () => {
    const response = await fetch("http://localhost:5205/api/Documents/ask", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        documentId: documentId,
        question: question
      })
    });

    const data = await response.text();
    setAnswer(data);
  };

  return (
    <div style={{ padding: "40px", fontFamily: "Arial" }}>
      <h1>AI Research Insight Dashboard</h1>

      <h2>Upload Document</h2>
      <input
        type="text"
        placeholder="File Name"
        value={fileName}
        onChange={(e) => setFileName(e.target.value)}
      />
      <br /><br />
      <textarea
        rows="5"
        cols="50"
        placeholder="Paste document content here..."
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />
      <br /><br />
      <button onClick={uploadDocument}>Upload</button>

      <hr />

      <h2>Ask Question</h2>
      <input
        type="text"
        placeholder="Ask something..."
        value={question}
        onChange={(e) => setQuestion(e.target.value)}
      />
      <br /><br />
      <button onClick={askQuestion}>Ask</button>

      <h3>Answer:</h3>
      <p>{answer}</p>
    </div>
  );
}

export default App;