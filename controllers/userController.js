const userService = require("../services/userService");

// GET all users
exports.getAllUsers = (req, res) => {
    const users = userService.getAllUsers(req.query);

    res.status(200).json({
        success: true,
        message: "Users fetched successfully",
        data: users
    });
};

// GET user by ID
exports.getUserById = (req, res) => {
    const user = userService.getUserById(req.params.id);

    if (!user) {
        return res.status(404).json({
            success: false,
            message: "User not found",
            data: null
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
    const { name, email } = req.body;

    if (!name || !email) {
        return res.status(400).json({
            success: false,
            message: "Name and email are required.",
            data: null
        });
    }

    const user = userService.createUser(req.body);

    res.status(201).json({
        success: true,
        message: "User created successfully",
        data: user
    });
};

// PUT user
exports.updateUser = (req, res) => {
    const { name, email } = req.body;

    if (!name || !email) {
        return res.status(400).json({
            success: false,
            message: "Name and email are required.",
            data: null
        });
    }

    const user = userService.updateUser(req.params.id, req.body);

    res.status(200).json({
        success: true,
        message: "User updated successfully",
        data: user
    });
};

// DELETE user
exports.deleteUser = (req, res) => {
    const user = userService.deleteUser(req.params.id);

    res.status(200).json({
        success: true,
        message: "User deleted successfully",
        data: user
    });
};