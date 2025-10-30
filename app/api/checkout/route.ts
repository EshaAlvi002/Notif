import { createRouteHandlerClient } from '@supabase/auth-helpers-nextjs';
import { cookies } from 'next/headers';
import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  const supabase = createRouteHandlerClient({ cookies });

  try {
    // Get the current user
    const {
      data: { session },
    } = await supabase.auth.getSession();

    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { cartItems } = await request.json();

    if (!cartItems || cartItems.length === 0) {
      return NextResponse.json({ error: 'Cart is empty' }, { status: 400 });
    }

    // Calculate total
    const total = cartItems.reduce(
      (sum: number, item: any) => sum + item.price * item.quantity,
      0
    );

    // Create order
    const { data: order, error: orderError } = await supabase
      .from('orders')
      .insert({
        user_id: session.user.id,
        email: session.user.email,
        total,
        status: 'completed', // In production, this would be 'pending' until payment
      })
      .select()
      .single();

    if (orderError) {
      console.error('Order error:', orderError);
      return NextResponse.json({ error: 'Failed to create order' }, { status: 500 });
    }

    // Get product details from database to ensure we have the correct PDF URLs
    const productSlugs = cartItems.map((item: any) => item.slug);
    const { data: products, error: productsError } = await supabase
      .from('products')
      .select('*')
      .in('slug', productSlugs);

    if (productsError) {
      console.error('Products error:', productsError);
      return NextResponse.json({ error: 'Failed to fetch products' }, { status: 500 });
    }

    // Create order items with PDF URLs
    const orderItems = cartItems.map((item: any) => {
      const product = products.find((p: any) => p.slug === item.slug);
      return {
        order_id: order.id,
        product_id: product?.id,
        product_slug: item.slug,
        product_title: item.title,
        price: item.price,
        quantity: item.quantity,
        pdf_url: product?.pdf_url,
      };
    });

    const { error: itemsError } = await supabase
      .from('order_items')
      .insert(orderItems);

    if (itemsError) {
      console.error('Order items error:', itemsError);
      return NextResponse.json({ error: 'Failed to create order items' }, { status: 500 });
    }

    return NextResponse.json({
      success: true,
      orderId: order.id,
      message: 'Order created successfully',
    });
  } catch (error) {
    console.error('Checkout error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}