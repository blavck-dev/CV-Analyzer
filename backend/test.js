const supabase = require('./supabase');

async function testConnection() {
    const { data, error } = await supabase.from('users').select('*'); // استبدل 'users' باسم جدول موجود
    if (error) console.error('Error:', error);
    else console.log('Data:', data);
}

testConnection();
