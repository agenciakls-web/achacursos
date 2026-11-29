/** @type {import('next').NextConfig} */
const nextConfig = {
    async headers() {
        return [
            {
                source: '/:path*',
                headers: [
                    { key: 'X-Content-Type-Options', value: 'nosniff' },
                    { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
                    { key: 'Strict-Transport-Security', value: 'max-age=63072000' },
                    { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
                    { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
                ],
            },
        ]
    },
    async rewrites() {
        return {
            beforeFiles: [
                // if the host is `app.fabiofreitas.com.br`,
                // this rewrite will be applied
                {
                    source: '/:path*',
                    has: [
                        {
                            type: 'host',
                            value: 'links.fabiofreitas.com.br',
                        },
                    ],
                    destination: '/links/:path*',
                },
            ]
        }
    }
}

module.exports = nextConfig
