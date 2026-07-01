export function generateId() {
  return Date.now().toString() + Math.toString(16).slice(2);
}

export function formatDate(date) {
  if (!date) return "no due date";

  const options = {
    day: "numeric",
    month: "short",
    year: "numeric",
  };

  return new Date(date).toLocaleDateString("en-IN", options);
}

// show toast

export function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => {
    toast.classList.remove("show");
  }, 2500);
}
// GET ELEMENT
export function $(selector) {
  return document.querySelector(selector);
}

// GET ALL ELEMENTS

export function $$(selector) {
  return document.querySelectorAll(selector);
}

// CREATE ELEMENTS

export function createElement(tag, className = "") {
  const element = document.createElement(tag);
  if (className) {
    element.className = className;
  }
  return element;
}

// SAVE JSON

export function loadJSON(key) {
  return JSON.parse(localStorage.getItem(key)) || [];
}


// RANDOM COLOR

export function randomColor(){
  const colors = [
    "#8b5cf6",
        "#3b82f6",
        "#22c55e",
        "#ef4444",
        "#f59e0b"
  ]
}