import type { Request, Response, NextFunction } from "express";
import { db } from "../../../prisma/db.ts";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export const login = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { email, password } = req.body

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Missing Required Fields"
            })
        }

        const user = await db.orm.public.users
            .where({ email })
            .first()

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        const match = bcrypt.compareSync(password, user.password);
        if (match) {
            if (!process.env.JWT_SECRET) {
                return res.status(500).json({ success: false, message: "JWT secret is not defined" });
            }
            let token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: "1h" })

            res.cookie("session", token, {
                httpOnly: true,
                secure: process.env.NODE_ENV === "production",
                sameSite: "lax",
                maxAge: 60 * 60 * 1000
            });

            let data = {
                id: user.id,
                username: user.username,
                email: user.email
            }
            return res.status(200).json({ success: true, data, message: "Login successfully" });
        } else {
            return res.status(400).json({ success: false, message: "Incorrect Password" });
        }
    } catch (error) {
        console.error("Error in login", error)
        next(error);
    }
};

export const logout = async (req: Request, res: Response, next: NextFunction) => {
    try {
        res.clearCookie("session");

        return res.status(200).json({ success: true, message: "Logged out" });
    } catch (error) {
        console.error("Error in logout", error)
        next(error);
    }
};