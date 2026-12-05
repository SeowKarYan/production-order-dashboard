import type { Request, Response, NextFunction } from "express";
import { db } from "../../../prisma/db.ts";

export const getOrders = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const orders = await db.orm.public.orders
            .orderBy((o) => o.created_at.desc())
            .all()

        return res.status(200).json({
            success: true,
            data: orders,
            message: "Fetch orders successfully!"
        });
    } catch (error) {
        console.error("Error in get orders", error)
        next(error);
    }
};

export const createOrder = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { product_name, quantity, due_date } = req.body

        if (!product_name || !quantity || !due_date) {
            return res.status(400).json({
                success: false,
                message: "Missing Required Fields"
            })
        }

        const quantityNumber = Number(quantity)

        if (!Number.isInteger(quantityNumber) || quantityNumber <= 0) {
            return res.status(400).json({
                success: false,
                message: 'Quantity must be a positive integer'
            });
        }

        let endOfDueDate = new Date(due_date).setHours(23, 59, 59, 999)
        if (new Date(endOfDueDate) <= new Date()) {
            return res.status(400).json({
                success: false,
                message: 'Due date must be future date'
            });
        }

        const order = await db.orm.public.orders.create({
            product_name,
            quantity: quantityNumber,
            due_date: new Date(endOfDueDate),
        })

        return res.status(201).json({
            success: true,
            data: order,
            message: "Order created successfully!"
        });
    } catch (error) {
        console.error("Error in create order", error)
        next(error);
    }
};

export const updateOrder = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const { id } = req.params
        const { status } = req.body

        if (!status) {
            return res.status(400).json({
                success: false,
                message: "Missing Required Fields"
            })
        }

        let orderStatus = ["Pending", "In Progress", "Completed"]
        if (!orderStatus.includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid Order Status"
            })
        }

        if (typeof id !== 'string') {
            return res.status(400).json({
                success: false,
                message: 'Invalid order ID'
            })
        }

        const order = await db.orm.public.orders
            .where({ id })
            .first()

        if (!order) {
            return res.status(404).json({
                success: false,
                message: 'Order not found'
            });
        }

        const updatedOrder = await db.orm.public.orders
            .where({ id })
            .update({ status })

        return res.status(200).json({
            success: true,
            data: updatedOrder,
            message: "Order updated successfully!"
        });
    } catch (error) {
        console.error("Error in update order", error)
        next(error);
    }
};