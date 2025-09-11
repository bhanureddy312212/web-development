document.addEventListener("DOMContentLoaded", function() {
  const hamburger = document.getElementById("hamburger")
  const navLinks = document.getElementById("navLinks")
  const themeToggle = document.getElementById("themeToggle")
  const readMoreButtons = document.querySelectorAll(".read-more")
  const commentForm = document.getElementById("commentForm")
  const commentList = document.getElementById("commentList")

  hamburger.addEventListener("click", function() {
    navLinks.classList.toggle("open")
  })

  readMoreButtons.forEach(function(button) {
    button.addEventListener("click", function() {
      const postId = button.getAttribute("data-post")
      const postContent = document.getElementById(postId)
      postContent.style.display = postContent.style.display === "block" ? "none" : "block"
      if (postContent.style.display === "block") {
        postContent.scrollIntoView({ behavior: "smooth", block: "center" })
      }
    })
  })

  if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark")
  }

  themeToggle.addEventListener("click", function() {
    document.body.classList.toggle("dark")
    localStorage.setItem("theme", document.body.classList.contains("dark") ? "dark" : "light")
  })

  commentForm.addEventListener("submit", function(e) {
    e.preventDefault()
    const name = document.getElementById("name").value.trim()
    const email = document.getElementById("email").value.trim()
    const message = document.getElementById("message").value.trim()
    if (!name || !email || !message) return
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    if (!emailValid) return
    const comment = { name: name, email: email, message: message }
    const comments = JSON.parse(localStorage.getItem("comments") || "[]")
    comments.push(comment)
    localStorage.setItem("comments", JSON.stringify(comments))
    displayComments()
    commentForm.reset()
  })

  function displayComments() {
    const comments = JSON.parse(localStorage.getItem("comments") || "[]")
    commentList.innerHTML = ""
    comments.forEach(function(c) {
      const div = document.createElement("div")
      div.textContent = c.name + ": " + c.message
      commentList.appendChild(div)
    })
  }

  displayComments()
})