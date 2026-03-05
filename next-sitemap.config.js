/** @type {import('next-sitemap').IConfig} */
module.exports = {
    siteUrl: process.env.SITE_URL || 'https://2ko.co.uk',
    generateRobotsTxt: true,
    exclude: ['/server-sitemap.xml'], // Provide if you want to exclude anything
    generateIndexSitemap: false,
};
