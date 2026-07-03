import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, required: true }, // stored as a bcrypt hash, never plaintext
    isAdmin: { type: Boolean, default: false },
  },
  { timestamps: true } // adds createdAt / updatedAt automatically
);

// Instance method — callable on any document you get back from a query:
//   const user = await User.findOne({ email });
//   await user.matchPassword('typedPassword');
userSchema.methods.matchPassword = async function (enteredPassword) {
  return bcrypt.compare(enteredPassword, this.password);
};

// Mongoose "pre save" hook: runs automatically right before .save() persists
// the document. This is where we hash the password so plaintext never
// touches the database. `this` is the document being saved.
userSchema.pre('save', async function (next) {
  // isModified() is important here — without it, every time you save a
  // user (e.g. just updating their name) you'd re-hash the already-hashed
  // password and break their login.
  if (!this.isModified('password')) {
    return next();
  }

  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

const User = mongoose.model('User', userSchema);

export default User;
