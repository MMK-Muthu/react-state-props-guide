import React, { useState } from 'react';
import './App.css';

// ============================================
// SECTION 1: PROPS EXAMPLES
// ============================================

// Simple component receiving props
function Greeting({ name, emoji }) {
  return (
    <div className="greeting-box">
      <span className="emoji">{emoji}</span>
      <span>Hello, <strong>{name}</strong>!</span>
    </div>
  );
}

// Card component with multiple props
function UserCard({ name, role, avatar, isOnline }) {
  return (
    <div className={`user-card ${isOnline ? 'online' : 'offline'}`}>
      <div className="avatar">{avatar}</div>
      <div className="user-info">
        <h4>{name}</h4>
        <p>{role}</p>
      </div>
      <div className={`status-dot ${isOnline ? 'online' : 'offline'}`}></div>
    </div>
  );
}

// Button component with props including functions
function ActionButton({ label, color, onClick }) {
  return (
    <button 
      className="action-btn"
      style={{ backgroundColor: color }}
      onClick={onClick}
    >
      {label}
    </button>
  );
}

// ============================================
// SECTION 2: STATE EXAMPLES
// ============================================

// Counter Example - Basic State
function CounterExample() {
  const [count, setCount] = useState(0);

  return (
    <div className="demo-box">
      <h4>Counter Example</h4>
      <div className="counter-display">
        <button onClick={() => setCount(count - 1)}>−</button>
        <span className="count-value">{count}</span>
        <button onClick={() => setCount(count + 1)}>+</button>
      </div>
      <button className="reset-btn" onClick={() => setCount(0)}>Reset</button>
    </div>
  );
}

// Toggle Example - Boolean State
function ToggleExample() {
  const [isOn, setIsOn] = useState(false);

  return (
    <div className="demo-box">
      <h4>Toggle Example</h4>
      <div 
        className={`toggle-switch ${isOn ? 'on' : 'off'}`}
        onClick={() => setIsOn(!isOn)}
      >
        <div className="toggle-slider"></div>
      </div>
      <p className="toggle-status">Status: {isOn ? '🟢 ON' : '🔴 OFF'}</p>
    </div>
  );
}

// Input Example - String State
function InputExample() {
  const [text, setText] = useState('');

  return (
    <div className="demo-box">
      <h4>Input Example</h4>
      <input 
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type something..."
        className="text-input"
      />
      <p className="input-preview">You typed: <strong>{text || '...'}</strong></p>
      <p className="char-count">Characters: {text.length}</p>
    </div>
  );
}

// List Example - Array State
function ListExample() {
  const [items, setItems] = useState(['Apple', 'Banana', 'Orange']);
  const [newItem, setNewItem] = useState('');

  const addItem = () => {
    if (newItem.trim()) {
      setItems([...items, newItem]);
      setNewItem('');
    }
  };

  const removeItem = (index) => {
    setItems(items.filter((_, i) => i !== index));
  };

  return (
    <div className="demo-box">
      <h4>List Example</h4>
      <div className="add-item-form">
        <input 
          type="text"
          value={newItem}
          onChange={(e) => setNewItem(e.target.value)}
          placeholder="Add item..."
          className="text-input"
          onKeyPress={(e) => e.key === 'Enter' && addItem()}
        />
        <button onClick={addItem} className="add-btn">Add</button>
      </div>
      <ul className="item-list">
        {items.map((item, index) => (
          <li key={index}>
            {item}
            <button onClick={() => removeItem(index)} className="remove-btn">×</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

// ============================================
// SECTION 3: STATE + PROPS COMBINED
// ============================================

// Child component that receives state via props
function ColorBox({ color, onClick }) {
  return (
    <div 
      className="color-box"
      style={{ backgroundColor: color }}
      onClick={onClick}
    >
      {color}
    </div>
  );
}

// Parent with state, passing to children via props
function ColorPicker() {
  const [selectedColor, setSelectedColor] = useState('#6c5ce7');
  const colors = ['#6c5ce7', '#00cec9', '#fd79a8', '#ffeaa7', '#55efc4', '#ff7675'];

  return (
    <div className="demo-box">
      <h4>State + Props Combined</h4>
      <p className="demo-description">Parent state passed to children as props</p>
      <div className="color-grid">
        {colors.map(color => (
          <ColorBox 
            key={color}
            color={color}
            onClick={() => setSelectedColor(color)}
          />
        ))}
      </div>
      <div 
        className="selected-color-display"
        style={{ backgroundColor: selectedColor }}
      >
        Selected: {selectedColor}
      </div>
    </div>
  );
}

// ============================================
// CODE DISPLAY COMPONENT
// ============================================

function CodeBlock({ code, title }) {
  const [copied, setCopied] = useState(false);

  const copyCode = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="code-block">
      <div className="code-header">
        <span>{title}</span>
        <button onClick={copyCode} className="copy-btn">
          {copied ? '✓ Copied!' : '📋 Copy'}
        </button>
      </div>
      <pre><code>{code}</code></pre>
    </div>
  );
}

// ============================================
// MAIN APP COMPONENT
// ============================================

function App() {
  const [activeSection, setActiveSection] = useState('state');

  // Code examples
  const stateCode = `// Using useState Hook
import React, { useState } from 'react';

function Counter() {
  // Declare state variable 'count' with initial value 0
  const [count, setCount] = useState(0);

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>
    </div>
  );
}`;

  const propsCode = `// Receiving Props in a Component
function Greeting({ name, emoji }) {
  return (
    <div>
      <span>{emoji}</span>
      <span>Hello, {name}!</span>
    </div>
  );
}

// Using the component with props
<Greeting name="John" emoji="👋" />
<Greeting name="Sarah" emoji="🎉" />`;

  const combinedCode = `// Parent component with state
function Parent() {
  const [color, setColor] = useState('red');

  return (
    <div>
      {/* Passing state as props to child */}
      <Child 
        color={color} 
        onColorChange={setColor} 
      />
    </div>
  );
}

// Child receives state via props
function Child({ color, onColorChange }) {
  return (
    <div style={{ background: color }}>
      <button onClick={() => onColorChange('blue')}>
        Change to Blue
      </button>
    </div>
  );
}`;

  return (
    <div className="app">
      {/* Hero Section */}
      <header className="hero">
        <div className="hero-content">
          <h1>
            <span className="react-logo">⚛️</span>
            React State & Props
          </h1>
          <p className="hero-subtitle">
            Master the fundamentals of React with interactive examples
          </p>
        </div>
        <div className="hero-shapes">
          <div className="shape s1"></div>
          <div className="shape s2"></div>
          <div className="shape s3"></div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="nav-tabs">
        <button 
          className={activeSection === 'state' ? 'active' : ''}
          onClick={() => setActiveSection('state')}
        >
          📦 State
        </button>
        <button 
          className={activeSection === 'props' ? 'active' : ''}
          onClick={() => setActiveSection('props')}
        >
          🎁 Props
        </button>
        <button 
          className={activeSection === 'combined' ? 'active' : ''}
          onClick={() => setActiveSection('combined')}
        >
          🔗 Combined
        </button>
      </nav>

      <main className="main-content">
        {/* STATE SECTION */}
        {activeSection === 'state' && (
          <section className="section fade-in">
            <div className="section-header">
              <h2>📦 What is State?</h2>
              <div className="underline"></div>
            </div>

            <div className="concept-card">
              <h3>Definition</h3>
              <p>
                <strong>State</strong> is a built-in React object that stores data 
                that belongs to a component. When state changes, the component re-renders 
                to reflect the new data.
              </p>
            </div>

            <div className="key-points">
              <div className="point">
                <span className="point-icon">🔄</span>
                <div>
                  <h4>Mutable</h4>
                  <p>State can be changed using setState functions</p>
                </div>
              </div>
              <div className="point">
                <span className="point-icon">🏠</span>
                <div>
                  <h4>Local</h4>
                  <p>State is private to the component that owns it</p>
                </div>
              </div>
              <div className="point">
                <span className="point-icon">🔃</span>
                <div>
                  <h4>Triggers Re-render</h4>
                  <p>Changing state causes the component to update</p>
                </div>
              </div>
            </div>

            <CodeBlock title="State Example" code={stateCode} />

            <h3 className="examples-title">🎮 Interactive Examples</h3>
            <div className="examples-grid">
              <CounterExample />
              <ToggleExample />
              <InputExample />
              <ListExample />
            </div>
          </section>
        )}

        {/* PROPS SECTION */}
        {activeSection === 'props' && (
          <section className="section fade-in">
            <div className="section-header">
              <h2>🎁 What are Props?</h2>
              <div className="underline"></div>
            </div>

            <div className="concept-card">
              <h3>Definition</h3>
              <p>
                <strong>Props</strong> (short for properties) are arguments passed 
                to React components. They allow you to pass data from a parent 
                component to a child component.
              </p>
            </div>

            <div className="key-points">
              <div className="point">
                <span className="point-icon">📖</span>
                <div>
                  <h4>Read-Only</h4>
                  <p>Props cannot be modified by the receiving component</p>
                </div>
              </div>
              <div className="point">
                <span className="point-icon">⬇️</span>
                <div>
                  <h4>One-Way Flow</h4>
                  <p>Data flows from parent to child only</p>
                </div>
              </div>
              <div className="point">
                <span className="point-icon">🎨</span>
                <div>
                  <h4>Any Data Type</h4>
                  <p>Can pass strings, numbers, objects, functions, etc.</p>
                </div>
              </div>
            </div>

            <CodeBlock title="Props Example" code={propsCode} />

            <h3 className="examples-title">🎮 Interactive Examples</h3>
            
            <div className="demo-box">
              <h4>Greeting Component with Props</h4>
              <p className="demo-description">Same component, different props</p>
              <div className="greetings-demo">
                <Greeting name="Alice" emoji="👋" />
                <Greeting name="Bob" emoji="🎉" />
                <Greeting name="Charlie" emoji="🚀" />
              </div>
            </div>

            <div className="demo-box">
              <h4>User Cards with Props</h4>
              <p className="demo-description">Complex data passed as props</p>
              <div className="cards-demo">
                <UserCard 
                  name="John Doe" 
                  role="Developer" 
                  avatar="👨‍💻" 
                  isOnline={true} 
                />
                <UserCard 
                  name="Jane Smith" 
                  role="Designer" 
                  avatar="👩‍🎨" 
                  isOnline={false} 
                />
                <UserCard 
                  name="Alex Johnson" 
                  role="Manager" 
                  avatar="👨‍💼" 
                  isOnline={true} 
                />
              </div>
            </div>

            <div className="demo-box">
              <h4>Button Component with Function Props</h4>
              <p className="demo-description">Passing functions as props</p>
              <div className="buttons-demo">
                <ActionButton 
                  label="Success" 
                  color="#00b894" 
                  onClick={() => alert('Success clicked!')} 
                />
                <ActionButton 
                  label="Warning" 
                  color="#fdcb6e" 
                  onClick={() => alert('Warning clicked!')} 
                />
                <ActionButton 
                  label="Danger" 
                  color="#d63031" 
                  onClick={() => alert('Danger clicked!')} 
                />
              </div>
            </div>
          </section>
        )}

        {/* COMBINED SECTION */}
        {activeSection === 'combined' && (
          <section className="section fade-in">
            <div className="section-header">
              <h2>🔗 State + Props Together</h2>
              <div className="underline"></div>
            </div>

            <div className="concept-card">
              <h3>How They Work Together</h3>
              <p>
                State and props work together in React. A parent component can hold 
                state and pass it down to children as props. When the parent's state 
                changes, the props automatically update, causing child components to re-render.
              </p>
            </div>

            <div className="flow-diagram">
              <div className="flow-box parent">
                <span>Parent Component</span>
                <small>Holds State</small>
              </div>
              <div className="flow-arrow">↓ passes as props</div>
              <div className="flow-box child">
                <span>Child Component</span>
                <small>Receives Props</small>
              </div>
            </div>

            <CodeBlock title="State + Props Combined" code={combinedCode} />

            <h3 className="examples-title">🎮 Interactive Example</h3>
            <ColorPicker />

            <div className="comparison-table">
              <h3>📊 State vs Props Comparison</h3>
              <table>
                <thead>
                  <tr>
                    <th>Feature</th>
                    <th>State</th>
                    <th>Props</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Ownership</td>
                    <td>Owned by component</td>
                    <td>Passed from parent</td>
                  </tr>
                  <tr>
                    <td>Mutability</td>
                    <td>Can be changed (setState)</td>
                    <td>Read-only</td>
                  </tr>
                  <tr>
                    <td>Scope</td>
                    <td>Local to component</td>
                    <td>External data</td>
                  </tr>
                  <tr>
                    <td>Usage</td>
                    <td>Internal component data</td>
                    <td>Configure components</td>
                  </tr>
                  <tr>
                    <td>Declaration</td>
                    <td>useState() hook</td>
                    <td>Function parameters</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>
        )}
      </main>

      {/* Footer */}
      <footer className="footer">
        <p>Built with React ⚛️ | Learning State & Props</p>
      </footer>
    </div>
  );
}

export default App;
