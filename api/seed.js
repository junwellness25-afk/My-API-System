import { createClient } from '@supabase/supabase-js';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Please use POST method' });
  }

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!supabaseUrl || !supabaseKey) {
    return res.status(500).json({ error: 'Missing Supabase environment variables.' });
  }

  const supabase = createClient(supabaseUrl, supabaseKey);
  const { keyword, businessAnchor } = req.body;

  try {
    const { data, error } = await supabase
      .from('bandit_matrix')
      .insert([{ 
        keyword: keyword, 
        anchor: businessAnchor,
        created_at: new Date()
      }])
      .select();

    if (error) throw error;

    return res.status(200).json({
      success: true,
      message: "全能增长系统：始祖商业种子注入成功！自动化已锁死。",
      saved_data: data
    });
  } catch (err) {
    return res.status(500).json({ success: false, error: err.message });
  }
}
