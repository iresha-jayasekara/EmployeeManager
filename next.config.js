const EMPLOYEE_API_URL = process.env.EMPLOYEE_API_URL ?? 'http://127.0.0.1:4000'

/** @type {import('next').NextConfig} */
const nextConfig = {
    reactStrictMode: false,
    // The browser calls the Express API through Next.js, so no CORS setup is needed
    async rewrites() {
      return [
        { source: '/api/employee', destination: `${EMPLOYEE_API_URL}/employee` },
        { source: '/api/employee/:empId', destination: `${EMPLOYEE_API_URL}/employee/:empId` },
      ]
    },
}

module.exports = nextConfig
