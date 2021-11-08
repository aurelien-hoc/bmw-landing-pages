'use strict'

let gulp = require('gulp'),
    argv = require('minimist')(process.argv.slice(2)),
    changed = require('gulp-changed'),
    gulpif = require('gulp-if'),
    imagemin = require('gulp-imagemin'),
    plumber = require('gulp-plumber')

let config = require('../config').img,
    productionEnv = argv.production

/**
 *
 * @param {Function} wrapper
 * @returns {*}
 */
function imgInternal(wrapper) {
    return wrapper(gulp.src(config.src))
        .pipe(changed(config.dest))
        .pipe(gulpif(productionEnv, imagemin({
            progressive: true,
        })))
        .pipe(gulp.dest(config.dest))
}

function img() {
    return imgInternal(x => x)
}

function imgNoFail() {
    return imgInternal(x => x.pipe(plumber()))
}

exports.img = img
exports.imgNoFail = imgNoFail
