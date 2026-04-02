class AuthController {
    constructor(authService) {
        this.authService = authService;
    }


    register = async (req, res) => {
        try {
            const user = await this.authService.register(req.body);

            return res.status(201).json({
                id: user.id,
                email: user.email,
            });
        } catch (err) {
            return res.status(400).json({ error: err.message });
        }
    };


    login = async (req, res) => {
        try {
            const token = await this.authService.login(req.body);
            res.status(200).json(token);
        } catch (err) {
            res.status(401).json({ error: err.message });
        }
    };
}

module.exports = AuthController;