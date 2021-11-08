'use strict'

let gulp = require('gulp'),
    config = require('../config').copy,
    merge = require('merge-stream'),
    plumber = require('gulp-plumber')

/**
 *
 * @param {Function} wrapper
 * @returns {*}
 */
function copyInternal(wrapper) {
    let tasks = config.map(conf => wrapper(gulp.src(conf.src, {'base': conf.base}))
        .pipe(gulp.dest(conf.dest)))
    return config.length ? merge(tasks) : gulp.src('.', {allowEmpty: true})
}

function copy() {
    return copyInternal(x => x)
}

function copyNoFail() {
    return copyInternal(x => x.pipe(plumber()))
}

exports.copy = copy
exports.copyNoFail = copyNoFail
