const fs = require("fs");
const path = require("path");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const archivoUsuarios = path.join(__dirname, "../data/usuarios.json");

function leerUsuarios() {
  return JSON.parse(fs.readFileSync(archivoUsuarios, "utf8"));
}

function guardarUsuarios(usuarios) {
  fs.writeFileSync(
    archivoUsuarios,
    JSON.stringify(usuarios, null, 2)
  );
}

// REGISTRO
const registrar = async (req, res) => {
  try {
    const { nombre, email, password } = req.body;

    if (!nombre || !email || !password) {
      return res.status(400).json({
        mensaje: "Todos los campos son obligatorios"
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        mensaje: "La contraseña debe tener al menos 6 caracteres"
      });
    }

    const usuarios = leerUsuarios();

    const existe = usuarios.find(
      usuario => usuario.email === email.toLowerCase()
    );

    if (existe) {
      return res.status(409).json({
        mensaje: "Este correo ya está registrado"
      });
    }

    const passwordHash = await bcrypt.hash(password, 10);

    const nuevoUsuario = {
      id: Date.now().toString(),
      nombre,
      email: email.toLowerCase(),
      password: passwordHash,
      rol: "usuario"
    };

    usuarios.push(nuevoUsuario);
    guardarUsuarios(usuarios);

    res.status(201).json({
      mensaje: "Usuario registrado correctamente"
    });

  } catch (error) {
    res.status(500).json({
      mensaje: "Error al registrar usuario"
    });
  }
};

// LOGIN
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        mensaje: "Correo y contraseña son obligatorios"
      });
    }

    const usuarios = leerUsuarios();

    const usuario = usuarios.find(
      usuario => usuario.email === email.toLowerCase()
    );

    if (!usuario) {
      return res.status(401).json({
        mensaje: "Credenciales incorrectas"
      });
    }

    const passwordCorrecta = await bcrypt.compare(
      password,
      usuario.password
    );

    if (!passwordCorrecta) {
      return res.status(401).json({
        mensaje: "Credenciales incorrectas"
      });
    }

    const token = jwt.sign(
      {
        id: usuario.id,
        rol: usuario.rol
      },
      process.env.JWT_SECRET,
      { expiresIn: "2h" }
    );

    res.json({
      mensaje: "Inicio de sesión correcto",
      token,
      usuario: {
        id: usuario.id,
        nombre: usuario.nombre,
        email: usuario.email,
        rol: usuario.rol
      }
    });

  } catch (error) {
    res.status(500).json({
      mensaje: "Error al iniciar sesión"
    });
  }
};

module.exports = {
  registrar,
  login
};