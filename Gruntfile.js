/* eslint unicorn/filename-case: off -- Stops eslint complaining about the filename */

/**
 Configure the fixture used by the Grunt smoke test.

 @param {typeof import('grunt')} grunt - The Grunt instance running this file.
 */
module.exports = function (grunt) {
	'use strict';

	grunt.initConfig({
		cfpathcheck: {
			options: {
				reporter: 'console',
				outFile: grunt.option('outFile'),
			},
			files: {
				src: './node_modules/cfpathcheck/fixtures/test-template.cfm',
			},
		},
	});

	// Load the plugin that provides the "cfpathcheck" task.
	grunt.loadTasks('./tasks');

	grunt.registerTask('default', ['cfpathcheck']);
};
