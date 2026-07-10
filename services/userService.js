// Mock user data
const users = [
    {
        id: 1,
        name: "John Doe",
        email: "john@example.com"
    },
    {
        id: 2,
        name: "Jane Smith",
        email: "jane@example.com"
    }
];

exports.getAllUsers = (query) => {
    let result = [...users];

    // Filter by name
    if (query.name) {
        result = result.filter(user =>
            user.name.toLowerCase().includes(query.name.toLowerCase())
        );
    }

    // Pagination
    const page = parseInt(query.page) || 1;
    const limit = parseInt(query.limit) || result.length;
    const start = (page - 1) * limit;
    const end = start + limit;

    return result.slice(start, end);
};

exports.getUserById = (id) => {
    return users.find(user => user.id == id);
};

exports.createUser = (user) => {
    return {
        id: users.length + 1,
        ...user
    };
};

exports.updateUser = (id, user) => {
    return {
        id: Number(id),
        ...user
    };
};

exports.deleteUser = (id) => {
    return {
        id: Number(id)
    };
};