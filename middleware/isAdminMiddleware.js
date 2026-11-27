
const isAdminMiddleware = async (req, res, next) => {

    const existUser = req.user;
    if (!existUser) {
        return res.status(404).json({
            msg: "User not found....."
        });
    }
    if (existUser.role !== 'admin') {
        return res.status(403).json({
            msg: "You do not have permission to do this."
        });
    }
    next();
}

export default isAdminMiddleware;