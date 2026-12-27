// 最小 Worker 入口：所有请求直接由静态资源处理（index.html / styles.css / app.js / config.js）。
// 保留这个入口是为了满足 Worker 发布配置；看板的数据读取逻辑在 app.js 中，直连 Supabase。
export default {
  async fetch(request, env) {
    return env.ASSETS.fetch(request);
  }
};
