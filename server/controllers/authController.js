
import jwt from 'jsonwebtoken';
import User from '../models/User.js';

const signToken = (id) => {
  if (!process.env.JWT_SECRET) {
    throw new Error('JWT_SECRET is missing in server/.env');
  }

  return jwt.sign(
    { id },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  );
};

const publicUser = (user) => {
  const obj = user.toObject();

  delete obj.password;
  delete obj.__v;

  obj.id = String(obj._id);

  return obj;
};

// REGISTER
export async function register(req, res) {
  try {
    const { name, email, password, role, userType, phone } = req.body;

    if (!name?.trim() || !email?.trim() || !password) {
      return res.status(400).json({
        error: 'Name, email and password are required'
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        error: 'Password must be at least 6 characters'
      });
    }

    const normalizedEmail = email.trim().toLowerCase();

    const existingUser = await User.findOne({
      email: normalizedEmail
    });

    if (existingUser) {
      return res.status(409).json({
        error: 'Email is already registered'
      });
    }

    const isAdmin =
      process.env.ADMIN_EMAIL &&
      normalizedEmail === process.env.ADMIN_EMAIL.trim().toLowerCase();

    const finalRole = isAdmin
      ? 'admin'
      : role === 'owner'
        ? 'owner'
        : 'user';

    const user = await User.create({
      name: name.trim(),
      email: normalizedEmail,
      password,
      phone: phone || '',
      role: finalRole,
      userType:
        finalRole === 'owner'
          ? 'Property Owner'
          : userType || 'Student'
    });

    res.status(201).json({
      token: signToken(user._id),
      user: publicUser(user)
    });

  } catch (err) {
    if (err.code === 11000) {
      return res.status(409).json({
        error: 'Email is already registered'
      });
    }

    res.status(500).json({
      error: err.message
    });
  }
}

// LOGIN
export async function login(req, res) {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        error: 'Email and password are required'
      });
    }

    const user = await User.findOne({
      email: email.trim().toLowerCase()
    });

    if (!user || !(await user.comparePassword(password))) {
      return res.status(401).json({
        error: 'Invalid email or password'
      });
    }

    res.json({
      token: signToken(user._id),
      user: publicUser(user)
    });

  } catch (err) {
    res.status(500).json({
      error: err.message
    });
  }
}

// GET LOGGED-IN USER
export async function getMe(req, res) {
  res.json({
    user: publicUser(req.user)
  });
}

// UPDATE PROFILE
const EDITABLE_FIELDS = [
  'name',
  'phone',
  'userType',
  'age',
  'gender',
  'occupation',
  'organization',
  'budget',
  'preferredArea',
  'moveInDate',
  'languages',
  'bio',
  'avatar',
  'savedListings',
  'savedRoommates'
];

export async function updateProfile(req, res) {
  try {
    const user = req.user;

    for (const field of EDITABLE_FIELDS) {
      if (req.body[field] !== undefined) {
        user[field] = req.body[field];
      }
    }

    if (req.body.lifestyle) {
      user.lifestyle = {
        ...(user.lifestyle?.toObject?.() || {}),
        ...req.body.lifestyle
      };
    }

    await user.save();

    res.json({
      user: publicUser(user)
    });

  } catch (err) {
    res.status(500).json({
      error: err.message
    });
  }
}

// GET REGISTERED USERS
export async function getUsers(req, res) {
  try {
    const users = await User.find({
      _id: { $ne: req.user._id },
      role: { $ne: 'admin' }
    })
      .select('-password -__v -email -savedListings -savedRoommates')
      .sort({ createdAt: -1 })
      .lean();

    res.json(
      users.map((user) => ({
        ...user,
        id: String(user._id)
      }))
    );

  } catch (err) {
    res.status(500).json({
      error: err.message
    });
  }
}

// GET TOTAL REGISTERED USERS
export async function getUserCount(req, res) {
  try {
    const count = await User.countDocuments();

    res.json({ count });

  } catch (err) {
    res.status(500).json({
      error: err.message
    });
  }
}
