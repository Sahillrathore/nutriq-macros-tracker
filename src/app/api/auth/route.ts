import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { connectDB } from "@/src/lib/mongodb";
import { User } from "@/src/models/User";
import { signToken } from "@/src/lib/auth";

export async function POST(req: Request) {
  try {
    await connectDB();
    const { action, name, email, password } = await req.json();

    if (action === "logout") {
      const res = NextResponse.json({ success: true });
      res.cookies.delete("macro_token");
      return res;
    }

    if (!email || !password) {
      return NextResponse.json({ error: "Email and password are required" }, { status: 400 });
    }

    if (action === "signup") {
      if (!name) return NextResponse.json({ error: "Name is required" }, { status: 400 });

      const existing = await User.findOne({ email: email.toLowerCase() });
      if (existing) {
        return NextResponse.json({ error: "Account already exists with this email" }, { status: 409 });
      }

      const hashedPassword = await bcrypt.hash(password, 10);
      const user = await User.create({ name, email, password: hashedPassword });

      const token = await signToken({ userId: user._id.toString(), email: user.email, name: user.name });
      const res = NextResponse.json({ user: { name: user.name, email: user.email } });
      res.cookies.set("macro_token", token, { httpOnly: true, path: "/", maxAge: 60 * 60 * 24 * 7 });
      return res;
    }

    // Login
    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return NextResponse.json({ error: "Invalid email or password" }, { status: 401 });
    }

    const token = await signToken({ userId: user._id.toString(), email: user.email, name: user.name });
    const res = NextResponse.json({ user: { name: user.name, email: user.email } });
    res.cookies.set("macro_token", token, { httpOnly: true, path: "/", maxAge: 60 * 60 * 24 * 7 });
    return res;
  } catch (err: any) {
    return NextResponse.json({ error: err.message || "Authentication failed" }, { status: 500 });
  }
}