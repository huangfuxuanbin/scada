/*
 * Supabase 连接配置（只放 public 的 anon / publishable key，切勿填写 service_role key）。
 * 留空时看板使用 app.js 内置的本地演示数据；填写后数据改为从 Supabase 表 esd_monitors 读取。
 *
 * supabaseUrl:     Supabase 控制台 → Project Settings → Data API → Project URL
 * supabaseAnonKey: Supabase 控制台 → Project Settings → API Keys → anon / publishable key
 * refreshSeconds:  页面自动重新读取 Supabase 的间隔（秒），最小 5 秒，默认 10 秒
 */
window.ESD_CONFIG = {
  supabaseUrl: 'https://hjurpjdgczpsbtixafji.supabase.co',
  supabaseAnonKey: 'sb_publishable_VuDiXpZSlx-dWIOkXNtvzA_Pm2e0eeH',
  table: 'esd_monitors',
  refreshSeconds: 10
};
