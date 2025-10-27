async function fetchUsers() {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    const data = await response.json();
    return data.map((user) => ({
      id: user.id,
      name: user.name,
      email: user.email,
    }));
  }
  
  async function getUserEmails() {
    const users = await fetchUsers();
    return users.map((u) => u.email);
  }