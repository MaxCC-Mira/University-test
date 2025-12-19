// backend/middleware/checkRol.js

export const checkRol = (rolesPermitidos = []) => {
  return (req, res, next) => {
    if (!req.user || !req.user.rol) {
      return res.status(401).json({
        ok: false,
        message: "No autenticado"
      });
    }

    if (!rolesPermitidos.includes(req.user.rol)) {
      return res.status(403).json({
        ok: false,
        message: "No tienes permisos"
      });
    }

    next();
  };
};
