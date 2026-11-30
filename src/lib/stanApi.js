import { requireSupabase } from './supabase';

export async function getStoreProducts() {
  const { data, error } = await requireSupabase().from('products').select('id,slug,name,category,description,tag,image_url,base_price_kes,is_customisable,product_variants(id,sku,size,colour,price_adjustment_kes,stock_on_hand)').eq('is_active', true).order('name');
  if (error) throw error;
  return data;
}

export async function getMyOrders() {
  const { data, error } = await requireSupabase().from('orders').select('*,order_items(*),payments(status,provider,amount_kes),shipments(*)').order('created_at', { ascending: false });
  if (error) throw error;
  return data;
}

export async function submitCustomDesign(payload) {
  const { data: { user }, error: authError } = await requireSupabase().auth.getUser();
  if (authError) throw authError;
  if (!user) throw new Error('Please sign in before submitting a custom design request.');
  const { data, error } = await requireSupabase().from('design_requests').insert({ ...payload, customer_id: user.id }).select().single();
  if (error) throw error;
  return data;
}

export async function getAdminOverview() {
  const client = requireSupabase();
  const [{ count: orders }, { count: customers }, { count: designs }, { data: recent }] = await Promise.all([
    client.from('orders').select('*', { count: 'exact', head: true }),
    client.from('profiles').select('*', { count: 'exact', head: true }).eq('role', 'customer'),
    client.from('design_requests').select('*', { count: 'exact', head: true }),
    client.from('orders').select('id,order_number,customer_name,total_kes,currency,status,created_at').order('created_at', { ascending: false }).limit(8)
  ]);
  return { orders: orders || 0, customers: customers || 0, designs: designs || 0, recent: recent || [] };
}
