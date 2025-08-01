const users = [
    { email: "johnsmith@gmail.com", password: "123" },
    { email: "jamesjamerson@gmail.com", password: "abc" },
    { email: "alisaleh@gmail.com", password: "pass" },
];

module.exports = {
    route: (app) => {
        app.post("/login", (req, res) => {
            console.log(req);
            const { email, password } = req.body;
            const valid = users.some(
                (user) => user.email === email && user.password === password
            ); /** foudn this function on w3schools i think we can use it
                it just checks if there's one match with the users
                so i think its fine to use since its native JS
                https://www.w3schools.com/jsref/jsref_some.asp
            */
            if (valid) {
                res.json({ valid: true });
            } else {
                res.json({ valid: false });
            }
        });
    },
};
