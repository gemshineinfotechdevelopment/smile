import crypto from 'node:crypto';
import mongoose from 'mongoose';

const SCRYPT_KEYLEN = 64;

function deriveKey(password, salt) {
  return new Promise((resolve, reject) => {
    crypto.scrypt(password, salt, SCRYPT_KEYLEN, (err, derivedKey) => {
      if (err) reject(err);
      else resolve(derivedKey);
    });
  });
}

const adminSchema = new mongoose.Schema(
  {
    username: {
      type: String,
      required: [true, 'Admin username is required'],
      unique: true,
      trim: true,
      lowercase: true,
    },
    passwordHash: {
      type: String,
      required: [true, 'Password hash is required'],
    },
    passwordSalt: {
      type: String,
      required: [true, 'Password salt is required'],
    },
    role: {
      type: String,
      default: 'admin',
      trim: true,
    },
  },
  {
    timestamps: true,
    toJSON: {
      transform(_doc, ret) {
        delete ret.passwordHash;
        delete ret.passwordSalt;
        return ret;
      },
    },
  }
);

adminSchema.statics.hashPassword = async function hashPassword(plainPassword) {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = await deriveKey(String(plainPassword), salt);
  return {
    passwordSalt: salt,
    passwordHash: derived.toString('hex'),
  };
};

adminSchema.methods.verifyPassword = async function verifyPassword(plainPassword) {
  const derived = await deriveKey(String(plainPassword), this.passwordSalt);
  const stored = Buffer.from(this.passwordHash, 'hex');
  if (derived.length !== stored.length) return false;
  return crypto.timingSafeEqual(derived, stored);
};

export default mongoose.model('Admin', adminSchema);
