import { useState, useCallback } from 'react';
import { toast } from 'react-hot-toast';
import { useSession } from 'next-auth/react';

interface OrderItem {
  productId: string;
  quantity: number;
  price: number;
  product: {
    name: string;
    description: string;
    image?: string;
  };
}

interface Order {
  id: string;
  userId: string;
  status: 'PENDING' | 'CONFIRMED' | 'DISPATCHED' | 'OUT_FOR_DELIVERY' | 'DELIVERED' | 'CANCELLED';
  deliveryCode?: string;
  deliveryFee: number;
  totalAmount: number;
  deliveryAddress: string;
  paymentMethod: string;
  createdAt: string;
  updatedAt: string;
  items: OrderItem[];
}

export function useOrders() {
  const { data: session } = useSession();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchOrders = useCallback(async () => {
    if (!session?.user?.id) return;

    try {
      setLoading(true);
      const response = await fetch('/api/orders');

      if (!response.ok) {
        throw new Error('Failed to fetch orders');
      }

      const data = await response.json();
      setOrders(data);
    } catch (error) {
      console.error('Error fetching orders:', error);
      toast.error('Failed to fetch orders');
    } finally {
      setLoading(false);
    }
  }, [session?.user?.id]);

  const createOrder = useCallback(async (orderData: {
    items: OrderItem[];
    deliveryAddress: string;
    paymentMethod: string;
  }) => {
    if (!session?.user?.id) return;
    try {
      setLoading(true);
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(orderData),
      });

      if (!response.ok) {
        throw new Error('Failed to create order');
      }

      const newOrder = await response.json();
      setOrders((prev) => [newOrder, ...prev]);
      toast.success('Order created successfully');
      return newOrder;
    } catch (error) {
      console.error('Error creating order:', error);
      toast.error('Failed to create order');
      throw error;
    } finally {
      setLoading(false);
    }
  }, [session?.user?.id]);

  const updateOrderStatus = useCallback(async (orderId: string, status: Order['status']) => {
    if (!session?.user?.id) return;
    try {
      setLoading(true);
      const response = await fetch(`/api/orders/${orderId}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ status }),
      });

      if (!response.ok) {
        throw new Error('Failed to update order status');
      }

      const updatedOrder = await response.json();
      setOrders((prev) =>
        prev.map((order) => (order.id === orderId ? updatedOrder : order))
      );
      toast.success('Order status updated successfully');
      return updatedOrder;
    } catch (error) {
      console.error('Error updating order status:', error);
      toast.error('Failed to update order status');
      throw error;
    } finally {
      setLoading(false);
    }
  }, [session?.user?.id]);

  const cancelOrder = useCallback(async (orderId: string) => {
    if (!session?.user?.id) return;
    try {
      setLoading(true);
      const response = await fetch(`/api/orders/${orderId}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error('Failed to cancel order');
      }

      const cancelledOrder = await response.json();
      setOrders((prev) =>
        prev.map((order) => (order.id === orderId ? cancelledOrder : order))
      );
      toast.success('Order cancelled successfully');
      return cancelledOrder;
    } catch (error) {
      console.error('Error cancelling order:', error);
      toast.error('Failed to cancel order');
      throw error;
    } finally {
      setLoading(false);
    }
  }, [session?.user?.id]);

  return {
    orders,
    loading,
    fetchOrders,
    createOrder,
    updateOrderStatus,
    cancelOrder,
  };
} 