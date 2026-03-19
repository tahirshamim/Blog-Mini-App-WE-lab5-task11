import { useState } from "react";

// ─── Static Posts ─────────────────────────────────────────────────────────────
const POSTS = [
  {
    id: 1,
    title: "Getting Started with React",
    category: "React",
    date: "March 1, 2025",
    summary: "Learn the basics of React including components, props, and state.",
    body: `React is a JavaScript library for building user interfaces. It was created by Facebook and is now one of the most popular frontend tools.

The core idea is simple: you build small, reusable pieces called components. Each component manages its own data using state, and receives external data through props.

To get started, you need Node.js installed. Then run:

  npx create-react-app my-app
  cd my-app
  npm start

This sets up everything you need. Your first component will look like this:

  function Hello() {
    return <h1>Hello, world!</h1>;
  }

That's it — a function that returns JSX. React takes care of rendering it to the browser.`,
  },
  {
    id: 2,
    title: "Understanding useState",
    category: "React",
    date: "March 5, 2025",
    summary: "A beginner's guide to the useState hook and how to manage state.",
    body: `useState is the most important React hook. It lets your component remember data between renders.

Here is the basic syntax:

  const [value, setValue] = useState(initialValue);

- value: the current data
- setValue: the function to update it
- initialValue: what it starts as

Every time you call setValue, React re-renders the component with the new value.

Common mistakes beginners make:
1. Mutating state directly (never do: state.push(item))
2. Forgetting that setState is asynchronous
3. Storing derived data in state (calculate it instead)

Practice by building small apps: a counter, a todo list, a form.`,
  },
  {
    id: 3,
    title: "Props vs State",
    category: "Concepts",
    date: "March 10, 2025",
    summary: "When to use props and when to use state — clearly explained.",
    body: `This is one of the most common points of confusion for beginners. Here is a simple rule:

STATE is data the component owns and can change.
PROPS is data passed in from a parent component.

Example:

  // Parent owns the state
  function Parent() {
    const [name, setName] = useState("Ali");
    return <Child name={name} />;
  }

  // Child receives it as a prop (read-only)
  function Child({ name }) {
    return <p>Hello, {name}</p>;
  }

The child cannot change name directly. If it needs to, the parent must pass down a function:

  <Child name={name} onChange={setName} />

This is called "lifting state up" — a core React pattern.`,
  },
  {
    id: 4,
    title: "Lists and Keys in React",
    category: "React",
    date: "March 14, 2025",
    summary: "How to render arrays and why the key prop matters.",
    body: `Rendering a list in React is done with the .map() method:

  const fruits = ["Apple", "Banana", "Mango"];

  return (
    <ul>
      {fruits.map((fruit, index) => (
        <li key={index}>{fruit}</li>
      ))}
    </ul>
  );

The key prop is required. React uses it internally to track which items changed, were added, or removed. Without it, React may re-render things incorrectly.

Best practice: use a unique id from your data as the key, not the array index. Index keys can cause bugs when items are reordered or deleted.

  items.map((item) => <li key={item.id}>{item.name}</li>)`,
  },
  {
    id: 5,
    title: "Beginner Mistakes in React",
    category: "Tips",
    date: "March 18, 2025",
    summary: "Five common mistakes beginners make and how to fix them.",
    body: `1. MUTATING STATE DIRECTLY
  Wrong:  state.push(item)
  Right:  setState([...state, item])

2. NOT USING KEY PROPS IN LISTS
  Always add a unique key when rendering arrays.

3. PUTTING EVERYTHING IN ONE COMPONENT
  Split your UI into small, focused components. If a component is more than 50 lines, consider breaking it up.

4. FORGETTING THAT JSX IS JAVASCRIPT
  You can use any JS expression inside {curly braces}. Ternaries, .map(), string methods — all work.

5. OVERUSING STATE
  Not everything needs to be in state. If a value can be calculated from existing state, just calculate it:

  // Don't do this:
  const [total, setTotal] = useState(0);

  // Do this:
  const total = cart.reduce((sum, item) => sum + item.price, 0);`,
  },
];

//  App
export default function BlogApp() {
  const [selectedId, setSelectedId]     = useState(null);  // null = list view
  const [activeCategory, setCategory]   = useState("All");

  const categories = ["All", ...new Set(POSTS.map((p) => p.category))];

  const filtered = POSTS.filter((p) =>
    activeCategory === "All" ? true : p.category === activeCategory
  );

  const selectedPost = POSTS.find((p) => p.id === selectedId);

  // ── Single post view ──
  if (selectedPost) {
    return (
      <div style={{ padding: "2rem", fontFamily: "Arial, sans-serif", maxWidth: "560px", margin: "0 auto" }}>
        <button onClick={() => setSelectedId(null)} style={{ marginBottom: "1.5rem" }}>
          ← Back to Posts
        </button>
        <span style={{ fontSize: "0.8rem", background: "#e0e7ff", padding: "0.2rem 0.6rem", borderRadius: "4px" }}>
          {selectedPost.category}
        </span>
        <h1 style={{ marginTop: "0.75rem" }}>{selectedPost.title}</h1>
        <p style={{ color: "#888", fontSize: "0.85rem", marginBottom: "1.5rem" }}>{selectedPost.date}</p>
        <div style={{ whiteSpace: "pre-line", lineHeight: "1.7", color: "#333" }}>
          {selectedPost.body}
        </div>
      </div>
    );
  }

  // ── Post list view ──
  return (
    <div style={{ padding: "2rem", fontFamily: "Arial, sans-serif", maxWidth: "560px", margin: "0 auto" }}>
      <h1>📝 React Blog</h1>
      <p style={{ color: "#666" }}>Beginner articles on React and JavaScript.</p>

      {/* Category filter */}
      <div style={{ display: "flex", gap: "0.5rem", marginBottom: "1.5rem", flexWrap: "wrap" }}>
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            style={{
              padding: "0.3rem 0.8rem",
              border: "1px solid",
              borderColor: activeCategory === cat ? "blue" : "#ddd",
              background: activeCategory === cat ? "#eff6ff" : "#fff",
              color: activeCategory === cat ? "blue" : "#555",
              borderRadius: "999px",
              cursor: "pointer",
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Post cards */}
      <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
        {filtered.map((post) => (
          <div
            key={post.id}
            style={{ border: "1px solid #ddd", borderRadius: "8px", padding: "1.25rem", cursor: "pointer", background: "#fafafa" }}
            onClick={() => setSelectedId(post.id)}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.4rem" }}>
              <span style={{ fontSize: "0.75rem", background: "#e0e7ff", padding: "0.15rem 0.5rem", borderRadius: "4px" }}>
                {post.category}
              </span>
              <span style={{ fontSize: "0.75rem", color: "#aaa" }}>{post.date}</span>
            </div>
            <h3 style={{ margin: "0.25rem 0" }}>{post.title}</h3>
            <p style={{ color: "#666", fontSize: "0.9rem", margin: "0.25rem 0 0.75rem" }}>{post.summary}</p>
            <span style={{ color: "blue", fontSize: "0.85rem" }}>Read more →</span>
          </div>
        ))}
      </div>
    </div>
  );
}