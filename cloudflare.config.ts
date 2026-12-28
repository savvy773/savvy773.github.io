// Cloudflare Worker "juns": static assets only, deployed by scripts/deploy-cf.sh (cf deploy .).
// Plain object, no build tool or package.json; .assetsignore keeps repo files off the site.
export default {
	worker: {
		name: "juns",
		compatibilityDate: "2026-10-17",
		observability: { enabled: false },
		assets: { notFoundHandling: "404-page" },
		domains: ["juns.win", "www.juns.win"],
	},
};
