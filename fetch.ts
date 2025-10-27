interface User {
    id: number;
    name: string;
    email: string;
}

async function fetchUsers(): Promise<User[]> {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");

    const data = await response.json();

    if (!Array.isArray(data)) {
        return [];
    }

    return data.map((user) => ({
        id: user.id,
        name: user.name,
        email: user.email,
    }));
}

async function getUserEmails(): Promise<string[]> {
    const users = await fetchUsers();
    return users.map((u) => u.email);
}

async function main() {
    const users = await fetchUsers();
    console.log("Users:", users);

    const emails = await getUserEmails();
    console.log("Emails:", emails);
}

main();