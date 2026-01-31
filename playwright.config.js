/** @type {import('@playwright/test').PlaywrightTestConfig} */
const config = {
	testDir: './tests',
	fullyParallel: false,
	workers: 1,
	reporter: 'html',
	use: {
		trace: 'on',
	},
};

module.exports = config;
