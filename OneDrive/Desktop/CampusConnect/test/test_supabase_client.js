import { createClient } from '@supabase/supabase-js';

const url = 'https://ncjdpaokjsrmyufzmhjq.supabase.co';
const key = 'sb_publishable_G2sXti7J8T_OSCwRlqLllg_0VNXnyfK';

console.log('Testing createClient with sb_publishable key...');
const supabase = createClient(url, key);

async function run() {
  try {
    const { data, error, status } = await supabase.from('issues').select('id').limit(1);
    console.log('Status:', status);
    console.log('Error:', error);
    console.log('Data:', data);
  } catch (err) {
    console.error('Exception caught:', err);
  }
}

run();
