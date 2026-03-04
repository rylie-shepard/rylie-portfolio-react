import React, { useMemo, useState } from "react";

function uid() {
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

export default function TodosApp() {
  const [todos, setTodos] = useState([
    { id: uid(), text: "Finish HTML page layout", completed: true },
    { id: uid(), text: "Convert contact form to React", completed: true },
    { id: uid(), text: "Push project to GitHub", completed: true },
    { id: uid(), text: "Survive...", completed: false },
  ]);

  const [newText, setNewText] = useState("");
  const [filter, setFilter] = useState("all");

  const visibleTodos = useMemo(() => {
    if (filter === "completed") return todos.filter((t) => t.completed);
    if (filter === "incomplete") return todos.filter((t) => !t.completed);
    return todos;
  }, [todos, filter]);

  function addTodo(e) {
    e.preventDefault();
    const text = newText.trim();
    if (!text) return;

    setTodos((prev) => [{ id: uid(), text, completed: false }, ...prev]);
    setNewText("");
  }

  function toggleTodo(id) {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t))
    );
  }

  function removeTodo(id) {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  }

  const counts = useMemo(() => {
    const completed = todos.filter((t) => t.completed).length;
    const total = todos.length;
    return { total, completed, remaining: total - completed };
  }, [todos]);

  return React.createElement(
    "div",
    { className: "container py-4" },
    React.createElement(
      "header",
      { className: "mb-4" },
      React.createElement("h1", { className: "h3 mb-1" }, "Todo Checklist"),
      React.createElement(
        "div",
        { className: "text-muted" },
        "Total: ",
        counts.total,
        " • Completed: ",
        counts.completed,
        " • Remaining: ",
        counts.remaining
      )
    ),

    React.createElement(
      "form",
      { className: "card card-body shadow-sm mb-3", onSubmit: addTodo },
      React.createElement(
        "div",
        { className: "row g-2 align-items-center" },

        React.createElement(
          "div",
          { className: "col-12 col-md" },
          React.createElement(
            "label",
            { className: "form-label mb-1", htmlFor: "newTodo" },
            "Add a task"
          ),
          React.createElement("input", {
            id: "newTodo",
            className: "form-control",
            type: "text",
            placeholder: "e.g., Study React state",
            value: newText,
            onChange: (e) => setNewText(e.target.value),
          })
        ),

        React.createElement(
          "div",
          { className: "col-12 col-md-auto mt-2 mt-md-0" },
          React.createElement(
            "button",
            { className: "btn btn-primary w-100", type: "submit" },
            "Add"
          )
        )
      ),
      React.createElement("div", { className: "form-text mt-2" }, "Tip: hit Enter to add quickly.")
    ),

    React.createElement(
      "div",
      { className: "d-flex flex-wrap gap-2 mb-3" },
      React.createElement(FilterButton, {
        active: filter === "all",
        onClick: () => setFilter("all"),
        children: "All",
      }),
      React.createElement(FilterButton, {
        active: filter === "completed",
        onClick: () => setFilter("completed"),
        children: "Completed",
      }),
      React.createElement(FilterButton, {
        active: filter === "incomplete",
        onClick: () => setFilter("incomplete"),
        children: "Incomplete",
      })
    ),

    React.createElement(
      "div",
      { className: "card shadow-sm" },
      React.createElement(
        "div",
        { className: "card-header d-flex align-items-center justify-content-between" },
        React.createElement("span", null, "Tasks"),
        React.createElement(
          "span",
          { className: "badge text-bg-secondary" },
          "Showing ",
          visibleTodos.length
        )
      ),

      React.createElement(
        "ul",
        { className: "list-group list-group-flush" },
        visibleTodos.length === 0
          ? React.createElement("li", { className: "list-group-item text-muted" }, "No todos to show.")
          : visibleTodos.map((todo) =>
              React.createElement(TodoRow, {
                key: todo.id,
                todo,
                onToggle: () => toggleTodo(todo.id),
                onRemove: () => removeTodo(todo.id),
              })
            )
      )
    )
  );
}

function FilterButton({ active, onClick, children }) {
  return React.createElement(
    "button",
    {
      type: "button",
      className: `btn ${active ? "btn-dark" : "btn-outline-dark"}`,
      onClick,
    },
    children
  );
}

function TodoRow({ todo, onToggle, onRemove }) {
  return React.createElement(
    "li",
    { className: "list-group-item d-flex align-items-center justify-content-between gap-3" },

    React.createElement(
      "div",
      { className: "d-flex align-items-center gap-2" },

      React.createElement("input", {
        className: "form-check-input",
        type: "checkbox",
        checked: todo.completed,
        onChange: onToggle,
        "aria-label": `Mark "${todo.text}" as completed`,
      }),

      React.createElement(
        "span",
        {
          style: {
            textDecoration: todo.completed ? "line-through" : "none",
            opacity: todo.completed ? 0.65 : 1,
          },
        },
        todo.text
      ),

      todo.completed
        ? React.createElement("span", { className: "badge text-bg-success" }, "Completed")
        : null
    ),

    React.createElement(
      "button",
      { type: "button", className: "btn btn-sm btn-outline-danger", onClick: onRemove },
      "Remove"
    )
  );
}
