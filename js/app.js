document.addEventListener('DOMContentLoaded', () => {
    // Elements
    const themeSelect = document.getElementById('theme-select');
    const languageSelect = document.getElementById('language-select');
    const bgButtons = document.querySelectorAll('.bg-btn');
    const paddingSlider = document.getElementById('padding-slider');
    const paddingVal = document.getElementById('padding-val');
    const shadowToggle = document.getElementById('shadow-toggle');
    
    const exportContainer = document.getElementById('export-container');
    const codeWindow = document.getElementById('code-window');
    const codeEditor = document.getElementById('code-editor');
    const prismThemeLink = document.getElementById('prism-theme');

    // State
    let state = {
        theme: 'tomorrow',
        language: 'javascript',
        padding: 64,
        shadow: true
    };

    // Mock Codes for different languages
    const mockCodes = {
        javascript: {
            title: 'script.js',
            code: `const greet = (name) => {\n  console.log(\`Hello, \${name}!\`);\n  return true;\n};\n\n// Start typing your code here...\ngreet('Developer');`
        },
        html: {
            title: 'index.html',
            code: `<!DOCTYPE html>\n<html lang="en">\n<head>\n  <meta charset="UTF-8">\n  <title>Document</title>\n</head>\n<body>\n  <h1>Hello World!</h1>\n</body>\n</html>`
        },
        css: {
            title: 'style.css',
            code: `.container {\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  height: 100vh;\n  background: #0f111a;\n  color: white;\n}`
        },
        python: {
            title: 'main.py',
            code: `def calculate_fibonacci(n):\n    if n <= 1:\n        return n\n    else:\n        return calculate_fibonacci(n-1) + calculate_fibonacci(n-2)\n\n# Generate first 10 Fibonacci numbers\nprint([calculate_fibonacci(i) for i in range(10)])`
        },
        java: {
            title: 'App.java',
            code: `public class App {\n    public static void main(String[] args) {\n        System.out.println("Hello, Developer!");\n        \n        List<String> tools = Arrays.asList("Java", "Spring");\n        tools.forEach(System.out::println);\n    }\n}`
        }
    };

    const windowTitle = document.getElementById('window-title');

    // Initialize Prism highlighting manually for contenteditable
    const highlightCode = () => {
        Prism.highlightElement(codeEditor);
    };

    // Need to handle contenteditable properly so we don't break cursor position when highlighting
    let timeout;
    codeEditor.addEventListener('keyup', () => {
        clearTimeout(timeout);
        timeout = setTimeout(() => {
            // Note: Prism.highlightElement can reset cursor position in contenteditable.
            // For a portfolio MVP, we apply a debounce so it highlights when the user pauses typing.
            Prism.highlightElement(codeEditor);
        }, 1000); 
    });

    // Theme Change
    themeSelect.addEventListener('change', (e) => {
        state.theme = e.target.value;
        prismThemeLink.href = `https://cdnjs.cloudflare.com/ajax/libs/prism/1.29.0/themes/prism-${state.theme}.min.css`;
        setTimeout(highlightCode, 100);
    });

    // Language Change
    languageSelect.addEventListener('change', (e) => {
        state.language = e.target.value;
        codeEditor.className = `language-${state.language}`;
        
        // Update mock code and title if available
        if (mockCodes[state.language]) {
            codeEditor.textContent = mockCodes[state.language].code;
            if (windowTitle) {
                windowTitle.textContent = mockCodes[state.language].title;
            }
        }
        
        Prism.highlightElement(codeEditor);
    });

    // Background Change
    bgButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            bgButtons.forEach(b => b.classList.remove('active'));
            const target = e.currentTarget;
            target.classList.add('active');
            
            const bg = target.getAttribute('data-bg');
            exportContainer.style.background = bg;
        });
    });

    // Padding Change
    paddingSlider.addEventListener('input', (e) => {
        const val = e.target.value;
        state.padding = val;
        paddingVal.textContent = `${val}px`;
        exportContainer.style.padding = `${val}px`;
    });

    // Shadow Change
    shadowToggle.addEventListener('change', (e) => {
        state.shadow = e.target.checked;
        if (state.shadow) {
            codeWindow.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.4)';
            codeWindow.style.border = '1px solid rgba(255, 255, 255, 0.1)';
        } else {
            codeWindow.style.boxShadow = 'none';
            codeWindow.style.border = '1px solid rgba(255, 255, 255, 0.2)';
        }
    });

    // Initial Highlight
    highlightCode();
});

// Toast Utility
window.showToast = (message) => {
    const existing = document.querySelector('.toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    document.body.appendChild(toast);

    void toast.offsetWidth;

    toast.classList.add('show');

    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
};
