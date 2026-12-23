const API_ORIGIN = (process.env.API_ORIGIN || "http://localhost:4000").replace(/\/+$/, "");
export default {
  reactStrictMode: true,
  async rewrites() {
    return [{ source: "/api/:path*", destination: `${API_ORIGIN}/:path*` }];
  },
};