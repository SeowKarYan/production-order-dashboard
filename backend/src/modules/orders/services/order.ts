import type { Request, Response, NextFunction } from "express";

export const getOrders = async (req: Request, res: Response, next: NextFunction) => {
    try {



        return res.status(200).json({
            success: true,
            // data: orders,
            message: "Fetch orders successfully!"
        });
    } catch (error) {
        console.error("Error in get orders", error)
        next(error);
    }
};

export const createOrder = async (req: Request, res: Response, next: NextFunction) => {
    try {


        return res.status(201).json({
            success: true,
            //data: orders,
            message: "Order created successfully!"
        });
    } catch (error) {
        console.error("Error in create order", error)
        next(error);
    }
};

export const updateOrder = async (req: Request, res: Response, next: NextFunction) => {
    try {


        return res.status(200).json({
            success: true,
            //data: orders,
            message: "Order updated successfully!"
        });
    } catch (error) {
        console.error("Error in update order", error)
        next(error);
    }
};