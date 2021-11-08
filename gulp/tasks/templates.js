'use strict'

const bs = require('./browsersync').bs,
    plumber = require('gulp-plumber')

let {src, dest} = require('gulp'),
    config = require('../config').templates,
    twig = require('gulp-twig'),
    gulpif = require('gulp-if')

/**
 *
 * @param {Function} wrapper
 * @returns {*}
 */
function templatesInternal(wrapper) {
    return wrapper(src(config.src))
        .pipe(twig({rethrow: true}))
        .pipe(dest(config.dest))
        .pipe(gulpif(parseInt(process.env.ENABLE_BROWSERSYNC) === 1, bs.reload({stream: true})))
}

function templates() {
    return templatesInternal(x => x)
}

function templatesNoFail() {
    return templatesInternal(x => x)
}

exports.templates = templates
exports.templatesNoFail = templatesNoFail
