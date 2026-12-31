/*
 * Grunt wrapper for cfpathcheck - grunt-cfpathcheck
 * https://github.com/timbeadle/grunt-cfpathcheck
 *
 * Copyright (c) 2015 Tim Beadle
 * Licensed under the MIT license.
 */

/**
 Register the cfpathcheck task.

 @param {typeof import('grunt')} grunt - The Grunt instance loading the plugin.
 */
module.exports = function (grunt) {
	'use strict';

	// Please see the Grunt documentation for more information regarding task
	// creation: https://gruntjs.com/creating-tasks

	grunt.registerMultiTask(
		'cfpathcheck',
		'Grunt wrapper for cfpathcheck',
		function () {
			/**
			 Task and target options merged with the defaults.

			 @type {{reporter: string, outFile?: string}}
			 */
			const options = this.options({
				reporter: 'console',
				outFile: undefined,
			});

			let file;

			if (this.filesSrc.length === 1) {
				file = this.filesSrc[0];
			}

			const done = this.async();

			(async function () {
				const cfpathcheck = await import('cfpathcheck');

				// Iterate over all specified file groups.
				if (typeof file !== 'undefined') {
					const violations = cfpathcheck.check(file);
					const output = cfpathcheck.formatter(violations, options.reporter);

					cfpathcheck.writeOutput(output);

					if (options.outFile) {
						const report = cfpathcheck.formatter(violations, 'checkstyle');
						if (typeof report !== 'string') {
							done(new TypeError('Expected Checkstyle output to be a string.'));
							return;
						}

						cfpathcheck.writeFile(report, options.outFile);
					}
				}

				done(true);
			})();
		},
	);
};
