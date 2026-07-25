const authService = require("./auth.service");

class AuthController {

    /**
     * Register User
     */
    async register(req, res, next) {

        try {

            const user = await authService.register(req.body);

            return res.status(201).json({
                success: true,
                message: "User registered successfully.",
                data: user
            });

        } catch (error) {

            next(error);

        }

    }

    /**
     * Login
     */
    async login(req, res, next) {

        try {

            const { email, password } = req.body;

            if (!email || !password) {

                return res.status(400).json({
                    success: false,
                    message: "Email and Password are required."
                });

            }

            const result = await authService.login(
                email,
                password
            );

            return res.status(200).json({
                success: true,
                message: "Login successful.",
                data: result
            });

        } catch (error) {

            next(error);

        }

    }

    /**
     * Refresh Access Token
     */
    async refreshToken(req, res, next) {

        try {

            const { refreshToken } = req.body;

            if (!refreshToken) {

                return res.status(400).json({
                    success: false,
                    message: "Refresh Token is required."
                });

            }

            const token = await authService.refreshToken(
                refreshToken
            );

            return res.status(200).json({
                success: true,
                data: token
            });

        } catch (error) {

            next(error);

        }

    }

    /**
     * Logout
     */
    async logout(req, res, next) {

        try {

            await authService.logout(req.user.id);

            return res.status(200).json({
                success: true,
                message: "Logout successful."
            });

        } catch (error) {

            next(error);

        }

    }

    /**
     * Current Logged-in User
     */
    async profile(req, res, next) {

        try {

            const profile = await authService.getProfile(
                req.user.id
            );

            return res.status(200).json({
                success: true,
                data: profile
            });

        } catch (error) {

            next(error);

        }

    }

    /**
     * Change Password
     */
    async changePassword(req, res, next) {

        try {

            const {
                currentPassword,
                newPassword
            } = req.body;

            if (!currentPassword || !newPassword) {

                return res.status(400).json({
                    success: false,
                    message: "Current password and new password are required."
                });

            }

            await authService.changePassword(
                req.user.id,
                currentPassword,
                newPassword
            );

            return res.status(200).json({
                success: true,
                message: "Password changed successfully."
            });

        } catch (error) {

            next(error);

        }

    }

}

module.exports = new AuthController();