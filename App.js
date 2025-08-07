import React, { useState } from 'react';
import { marked } from 'marked';
import './App.css';

marked.setOptions({
  breaks: true,
});

function App() {
  const [markdown, setMarkdown] = useState(`# Welcome to my Markdown Previewer!

## Sub-heading
### Smaller heading

This is inline code: \`<div></div>\`

\`\`\`
// This is a code block
function greet(name) {
  return "Hello, " + name;
}
\`\`\`

**Bold text**, _italic text_, and **_both!_**

> Blockquote

- List item 1
- List item 2

[Link to FreeCodeCamp](https://www.freecodecamp.org)

![Image](https://picsum.photos/200)
`);

  const handleChange = (e) => {
    setMarkdown(e.target.value);
  };

  return (
    <div className="App">
      <h1 className="title">Markdown Previewer</h1>
      <div className="container">
        <textarea
          id="editor"
          value={markdown}
          onChange={handleChange}
        />
        <div
          id="preview"
          dangerouslySetInnerHTML={{ __html: marked(markdown) }}
        />
      </div>
    </div>
  );
}

export default App;
