// Mock data for development.
// TODO: Replace this mock data with database queries using the service layer.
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

// GET all users
exports.getAllUsers = (req, res) => {
    res.status(200).json({
        success: true,
        message: "Users fetched successfully",
        data: users
    });
};

// GET user by ID
exports.getUserById = (req, res) => {
    const user = users.find(u => u.id == req.params.id);

    if (!user) {
        return res.status(404).json({
            success: false,
            message: "User not found"
        });
    }

    res.status(200).json({
        success: true,
        message: "User fetched successfully",
        data: user
    });
};

// POST user
exports.createUser = (req, res) => {
    const newUser = {
        id: users.length + 1,
        name: req.body.name,
        email: req.body.email
    };

    res.status(201).json({
        success: true,
        message: "User created successfully",
        data: newUser
    });
};

// PUT user
exports.updateUser = (req, res) => {
    const updatedUser = {
        id: Number(req.params.id),
        name: req.body.name,
        email: req.body.email
    };

    res.status(200).json({
        success: true,
        message: "User updated successfully",
        data: updatedUser
    });
};

// DELETE user
exports.deleteUser = (req, res) => {
    res.status(200).json({
        success: true,
        message: "User deleted successfully",
        data: {
            id: Number(req.params.id)
        }
    });
};