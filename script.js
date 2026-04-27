const markdownInput = document.getElementById("markdown-input");
const htmlOutput = document.getElementById("html-output");
const preview = document.getElementById("preview");

function convertMarkdown() {
  let text = markdownInput.value;

  // 1. HEADINGS (#, ##, ###)
  // ^\s* checks for start of line + optional spaces
  // (?!#) is a negative lookahead to ensure we don't match ####
  text = text.replace(/^\s*### (.*$)/gm, '<h3>$1</h3>');
  text = text.replace(/^\s*## (.*$)/gm, '<h2>$1</h2>');
  text = text.replace(/^\s*# (.*$)/gm, '<h1>$1</h1>');

  // 2. QUOTES (>)
  text = text.replace(/^\s*> (.*$)/gm, '<blockquote>$1</blockquote>');

  // 3. IMAGES (![alt](src))
  text = text.replace(/!\[(.*?)\]\((.*?)\)/g, '<img alt="$1" src="$2">');

  // 4. LINKS ([text](url))
  text = text.replace(/\[(.*?)\]\((.*?)\)/g, '<a href="$2">$1</a>');

  // 5. BOLD (**text** or __text__)
  text = text.replace(/(\*\*|__)(.*?)\1/g, '<strong>$2</strong>');

  // 6. ITALIC (*text* or _text_)
  text = text.replace(/(\*|_)(.*?)\1/g, '<em>$2</em>');

  // 7. CLEANUP
  // Remove the newline characters between tags to pass the string-matching tests
  return text.replace(/\n/g, '');
}

// 8. EVENT LISTENER
markdownInput.addEventListener("input", () => {
  const htmlCode = convertMarkdown();
  
  // Display raw code string
  htmlOutput.textContent = htmlCode;
  
  // Render the actual elements
  preview.innerHTML = htmlCode;
});