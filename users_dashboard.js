let allUsers = []

async function getUsers() {
  let loading = document.getElementById("loading")
  let error = document.getElementById("error")

  loading.style.display = "block"
  error.style.display = "none"

  try {
    let response = await fetch("https://jsonplaceholder.typicode.com/users")

    if (!response.ok) {
      throw new Error("Server Error")
    }

    let users = await response.json()

    loading.style.display = "none"

    allUsers = users

    displayUsers(users)

  } catch (err) {
    loading.style.display = "none"
    error.style.display = "block"
  }
}

function displayUsers(users) {
  let container = document.getElementById("container")
  container.innerHTML = ""

  users.forEach(user => {
    let card = document.createElement("div")
    card.className = "card"

    card.innerHTML = `
      <div class="name">${user.name}</div>
      <div class="email">${user.email}</div>
    `

    container.appendChild(card)
  })
}

// Search
document.getElementById("search").addEventListener("input", function () {
  let value = this.value.toLowerCase()

  let filtered = allUsers.filter(user =>
    user.name.toLowerCase().includes(value) ||
    user.email.toLowerCase().includes(value)
  )

  displayUsers(filtered)
})

getUsers()