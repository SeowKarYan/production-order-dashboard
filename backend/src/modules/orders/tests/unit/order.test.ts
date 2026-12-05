import type { Request, Response } from 'express';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

const {
  createOrderMock,
  getOrdersMock,
  orderByMock,
  whereOrderMock,
  firstOrderMock,
  updateOrderMock,
} = vi.hoisted(() => ({
  createOrderMock: vi.fn(),
  getOrdersMock: vi.fn(),
  orderByMock: vi.fn(),
  whereOrderMock: vi.fn(),
  firstOrderMock: vi.fn(),
  updateOrderMock: vi.fn(),
}));

vi.mock('../../../../prisma/db.ts', () => ({
  db: {
    orm: {
      public: {
        orders: {
          create: createOrderMock,
          orderBy: orderByMock,
          where: whereOrderMock,
        },
      },
    },
  },
}));

import { createOrder, getOrders, updateOrder } from '../../services/order';

afterEach(() => {
  vi.restoreAllMocks();
});

orderByMock.mockImplementation(() => ({ all: getOrdersMock }));
whereOrderMock.mockImplementation(() => ({
  first: firstOrderMock,
  update: updateOrderMock,
}));

function createResponse() {
  return {
    status: vi.fn().mockReturnThis(),
    json: vi.fn().mockReturnThis(),
  } as unknown as Response;
}

describe('createOrder', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('creates an order with a valid product name, quantity, and due date', async () => {
    const dueDate = new Date();
    dueDate.setDate(dueDate.getDate() + 1);
    const req = {
      body: {
        product_name: 'Widget',
        quantity: '3',
        due_date: dueDate.toISOString(),
      },
    } as Request;
    const res = createResponse();
    const createdOrder = { id: 'order-1', product_name: 'Widget', quantity: 3 };
    createOrderMock.mockResolvedValue(createdOrder);

    await createOrder(req, res, vi.fn());

    expect(createOrderMock).toHaveBeenCalledWith({
      product_name: 'Widget',
      quantity: 3,
      due_date: expect.any(Date),
    });

    expect(res.status).toHaveBeenCalledWith(201);
    expect(res.json).toHaveBeenCalledWith({
      success: true,
      data: createdOrder,
      message: 'Order created successfully!',
    });
  });

  it.each([
    ['negative quantity', '-2'],
    ['zero quantity', '0'],
    ['non-integer quantity', '1.5'],
    ['non-number quantity', 'abc']
  ])('rejects %s without creating an order', async (_label, quantity) => {
    const req = {
      body: {
        product_name: 'Widget',
        quantity,
        due_date: '2099-12-31',
      },
    } as Request;
    const res = createResponse();

    await createOrder(req, res, vi.fn());

    expect(createOrderMock).not.toHaveBeenCalled();
    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith({
      success: false,
      message: 'Quantity must be a positive integer',
    });
  });

  it('rejects a past due date without creating an order', async () => {
    const req = {
      body: {
        product_name: 'Widget',
        quantity: 1,
        due_date: '2000-01-01',
      },
    } as Request;
    const res = createResponse();

    await createOrder(req, res, vi.fn());

    expect(createOrderMock).not.toHaveBeenCalled();
    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith({
      success: false,
      message: 'Due date must be future date',
    });
  });

  it.each([
    ['product name', { quantity: 1, due_date: '2099-12-31' }],
    ['quantity', { product_name: 'Widget', due_date: '2099-12-31' }],
    ['due date', { product_name: 'Widget', quantity: 1 }],
  ])('rejects a missing %s without creating an order', async (_label, body) => {
    const req = { body } as Request;
    const res = createResponse();

    await createOrder(req, res, vi.fn());

    expect(createOrderMock).not.toHaveBeenCalled();
    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith({
      success: false,
      message: 'Missing Required Fields',
    });
  });

  it('forwards errors when creating an order fails', async () => {
    const error = new Error('Database unavailable');
    createOrderMock.mockRejectedValue(error);
    const req = {
      body: {
        product_name: 'Widget',
        quantity: 1,
        due_date: '2099-12-31',
      },
    } as Request;
    const res = createResponse();
    const next = vi.fn();
    vi.spyOn(console, 'error').mockImplementation(() => { });

    await createOrder(req, res, next);

    expect(createOrderMock).toHaveBeenCalledOnce();
    expect(next).toHaveBeenCalledWith(error);
    expect(res.status).not.toHaveBeenCalled();
    expect(res.json).not.toHaveBeenCalled();
  });
});

describe('getOrders', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('returns orders successfully', async () => {
    const orders = [{ id: 'order-1', product_name: 'Widget' }];
    getOrdersMock.mockResolvedValue(orders);
    const res = createResponse();

    await getOrders({} as Request, res, vi.fn());

    expect(orderByMock).toHaveBeenCalledOnce();
    expect(getOrdersMock).toHaveBeenCalledOnce();
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith({
      success: true,
      data: orders,
      message: 'Fetch orders successfully!',
    });
  });

  it('forwards errors when fetching orders fails', async () => {
    const error = new Error('Database unavailable');
    getOrdersMock.mockRejectedValue(error);
    const next = vi.fn();
    const res = createResponse();
    vi.spyOn(console, 'error').mockImplementation(() => { });

    await getOrders({} as Request, res, next);

    expect(next).toHaveBeenCalledWith(error);
    expect(res.status).not.toHaveBeenCalled();
    expect(res.json).not.toHaveBeenCalled();
  });
});

describe('updateOrder', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('updates an order successfully', async () => {
    const existingOrder = { id: 'order-1', status: 'Pending' };
    const updatedOrder = { id: 'order-1', status: 'In Progress' };
    firstOrderMock.mockResolvedValue(existingOrder);
    updateOrderMock.mockResolvedValue(updatedOrder);
    const req = {
      params: { id: 'order-1' },
      body: { status: 'In Progress' },
    } as unknown as Request;
    const res = createResponse();

    await updateOrder(req, res, vi.fn());

    expect(whereOrderMock).toHaveBeenCalledWith({ id: 'order-1' });
    expect(firstOrderMock).toHaveBeenCalledOnce();
    expect(updateOrderMock).toHaveBeenCalledWith({ status: 'In Progress' });
    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith({
      success: true,
      data: updatedOrder,
      message: 'Order updated successfully!',
    });
  });

  it('rejects a missing status', async () => {
    const req = {
      params: { id: 'order-1' },
      body: {},
    } as unknown as Request;
    const res = createResponse();

    await updateOrder(req, res, vi.fn());

    expect(whereOrderMock).not.toHaveBeenCalled();
    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith({
      success: false,
      message: 'Missing Required Fields',
    });
  });

  it('rejects an unsupported order status', async () => {
    const req = {
      params: { id: 'order-1' },
      body: { status: 'Cancelled' },
    } as unknown as Request;
    const res = createResponse();

    await updateOrder(req, res, vi.fn());

    expect(whereOrderMock).not.toHaveBeenCalled();
    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith({
      success: false,
      message: 'Invalid Order Status',
    });
  });

  it('returns not found when the order does not exist', async () => {
    firstOrderMock.mockResolvedValue(null);
    const req = {
      params: { id: 'missing-order' },
      body: { status: 'Completed' },
    } as unknown as Request;
    const res = createResponse();

    await updateOrder(req, res, vi.fn());

    expect(whereOrderMock).toHaveBeenCalledWith({ id: 'missing-order' });
    expect(updateOrderMock).not.toHaveBeenCalled();
    expect(res.status).toHaveBeenCalledWith(404);
    expect(res.json).toHaveBeenCalledWith({
      success: false,
      message: 'Order not found',
    });
  });

  it('forwards errors when updating an order fails', async () => {
    const error = new Error('Database unavailable');
    firstOrderMock.mockResolvedValue({ id: 'order-1', status: 'Pending' });
    updateOrderMock.mockRejectedValue(error);
    const req = {
      params: { id: 'order-1' },
      body: { status: 'Completed' },
    } as unknown as Request;
    const res = createResponse();
    const next = vi.fn();
    vi.spyOn(console, 'error').mockImplementation(() => { });

    await updateOrder(req, res, next);

    expect(next).toHaveBeenCalledWith(error);
    expect(res.status).not.toHaveBeenCalled();
    expect(res.json).not.toHaveBeenCalled();
  });
});
