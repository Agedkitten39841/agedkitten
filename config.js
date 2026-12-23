// config.js — تنظیمات مشترک Supabase
const APP_CONFIG = {
    supabaseUrl: "https://ziigiepvuqjethzanjka.supabase.co",
    supabaseKey: "sb_publishable_To2GG-pdTwB77nIfe5b20Q_ncT8eAOb",
};

const SUPABASE_HEADERS = {
    "apikey": APP_CONFIG.supabaseKey,
    "Authorization": "Bearer " + APP_CONFIG.supabaseKey,
};

const SUPABASE_JSON_HEADERS = {
    ...SUPABASE_HEADERS,
    "Content-Type": "application/json",
};
