import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import User from "./schema/userSchema.js";

const createAdmin = async () => {
  try {
    await mongoose.connect("mongodb://localhost:27017/dalton");
    console.log("Connected to DB...");

    const email = "admin@daltonprep.com";
    const password = "adminpassword123";

    let admin = await User.findOne({ email });

    if (admin) {
      console.log("Admin config updating...");
      admin.isAdmin = true;
      const salt = await bcrypt.genSalt(10);
      admin.password = await bcrypt.hash(password, salt);
      await admin.save();
      console.log("Admin account updated successfully!");
    } else {
      console.log("Creating new Admin...");
      const salt = await bcrypt.genSalt(10);
      const hash = await bcrypt.hash(password, salt);
      admin = await User.create({
        name: "Dalton Admin",
        email: email,
        password: hash,
        isAdmin: true,
      });
      console.log("New Admin account created successfully!");
    }

    console.log(`\n--- ADMIN CREDENTIALS ---`);
    console.log(`Email: ${email}`);
    console.log(`Password: ${password}`);
    console.log(`-------------------------\n`);
    
    process.exit(0);
  } catch (error) {
    console.error("Error setting up admin:", error);
    process.exit(1);
  }
};

createAdmin();
