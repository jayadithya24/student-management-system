import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import bcrypt from "bcryptjs";

const app = express();
app.use(express.json());
app.use(cors());

/* ✅ ✅ PASTE HERE ✅ ✅ */
app.get("/", (req, res) => {
  res.send("Backend working");
});
/* ✅ END */

// ✅ MongoDB Connection
mongoose
  .connect("mongodb://127.0.0.1:27017/mern_auth")
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

// ✅ Schemas
const studentSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
});

const adminSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
});

const Student = mongoose.model("Student", studentSchema);
const Admin = mongoose.model("Admin", adminSchema);

// ✅ Insert Dummy Admin Data (only once)
(async () => {
  const existingAdmin = await Admin.findOne({ email: "admin@gmail.com" });
  if (!existingAdmin) {
    const hashedPass = await bcrypt.hash("admin123", 10);
    await Admin.create({
      name: "Admin User",
      email: "admin@gmail.com",
      password: hashedPass,
    });
    console.log("Dummy admin created: admin@gmail.com / admin123");
  }
})();

// ✅ Signup Route (Students only)
app.post("/signup", async (req, res) => {
  const { name, email, password } = req.body;
  const existing = await Student.findOne({ email });
  if (existing) return res.json({ message: "Student already exists" });

  const hashedPass = await bcrypt.hash(password, 10);
  await Student.create({ name, email, password: hashedPass });
  res.json({ message: "Student registered successfully" });
});

// ✅ Login Route (Admin or Student)
app.post("/login", async (req, res) => {
  const { email, password, isAdmin } = req.body;
  const user = isAdmin
    ? await Admin.findOne({ email })
    : await Student.findOne({ email });

  if (!user) return res.json({ message: "User not found" });

  const validPass = await bcrypt.compare(password, user.password);
  if (!validPass) return res.json({ message: "Invalid password" });

  res.json({ message: `Welcome ${user.name}` });
});

// ✅ Get all students (for StudentPanel and AdminPanel)
app.get("/students", async (req, res) => {
  const students = await Student.find();
  res.json(students);
});

// ✅ Admin CRUD: Create student
app.post("/admin/student", async (req, res) => {
  const { name, email, password } = req.body;
  const existing = await Student.findOne({ email });
  if (existing) return res.json({ message: "Student already exists" });

  const hashedPass = password ? await bcrypt.hash(password, 10) : await bcrypt.hash("123456", 10);
  await Student.create({ name, email, password: hashedPass });
  res.json({ message: "Student created successfully" });
});

// ✅ Admin CRUD: Update student
app.put("/admin/student/:id", async (req, res) => {
  const { id } = req.params;
  const { name, email } = req.body;
  await Student.findByIdAndUpdate(id, { name, email });
  res.json({ message: "Student updated successfully" });
});

// ✅ Admin CRUD: Delete student
app.delete("/admin/student/:id", async (req, res) => {
  const { id } = req.params;
  await Student.findByIdAndDelete(id);
  res.json({ message: "Student deleted successfully" });
});

// ✅ Start Server
app.listen(5000, () => console.log("Server running on port 5000"));
