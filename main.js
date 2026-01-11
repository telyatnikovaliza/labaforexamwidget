import Dashboard from "./js/Dashboard.js"

// Инициализация приложения
document.addEventListener("DOMContentLoaded", () => {
  const container = document.getElementById("dashboard-container")
  const dashboard = new Dashboard(container)

  // Обработчики кнопок добавления виджетов
  document.getElementById("add-todo-btn").addEventListener("click", () => {
    dashboard.addWidget("todo")
  })

  document.getElementById("add-quote-btn").addEventListener("click", () => {
    dashboard.addWidget("quote")
  })

  document.getElementById("add-weather-btn").addEventListener("click", () => {
    dashboard.addWidget("weather")
  })

  document.getElementById("add-clock-btn").addEventListener("click", () => {
    dashboard.addWidget("clock")
  })

  document.getElementById("add-timer-btn").addEventListener("click", () => {
    dashboard.addWidget("timer")
  })

  document.getElementById("add-currency-btn").addEventListener("click", () => {
    dashboard.addWidget("currency")
  })

  console.log("[v0] Dashboard initialized successfully")
})
