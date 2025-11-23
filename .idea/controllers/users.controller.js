export function getUsersPage(req, res) {
    const users = [
        { id: 1, username: "Alex" },
        { id: 2, username: "Olena" }
    ];

    res.render("users/users", { title: "Users", users });
}

export function getUserPage(req, res) {
    const { userId } = req.params;

    res.render("users/user", {
        title: "User Details",
        user: { id: userId, username: "ExampleUser" }
    });
}
