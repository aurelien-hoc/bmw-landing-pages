'use strict'

const bs = require('./browsersync').bs

let gulp = require('gulp'),
    argv = require('minimist')(process.argv.slice(2)),
    sass = require('gulp-sass'),
    {gulpSassError} = require('gulp-sass-error'),
    autoprefixer = require('gulp-autoprefixer'),
    sourcemaps = require('gulp-sourcemaps'),
    gulpif = require('gulp-if'),
    csso = require('gulp-csso'),
    plumber = require('gulp-plumber'),
    postcss = require('gulp-postcss'),
    purgecss = require('@fullhuman/postcss-purgecss')

let config = require('../config').css,
    developmentEnv = argv.development,
    productionEnv = argv.production

/**
 *
 * @param {Function} wrapper
 * @returns {*}
 */
function cssInternal(wrapper) {
    return wrapper(gulp.src(config.src))
        .pipe(gulpif(developmentEnv, sourcemaps.init()))
        .pipe(sass().on('error', gulpSassError(true)))
        .pipe(gulpif(!config.disablePurge, postcss([
            purgecss({
                content: config.contentForPurgeCSS,
            }),
        ])))
        .pipe(gulpif(productionEnv, autoprefixer()))
        .pipe(gulpif(productionEnv, csso()))
        .pipe(gulpif(developmentEnv, sourcemaps.write()))
        .pipe(gulp.dest(config.dest))
        .pipe(gulpif(parseInt(process.env.ENABLE_BROWSERSYNC) === 1, bs.reload({stream: true})))
}

function css() {
    return cssInternal(x => x)
}

function cssNoFail() {
    return cssInternal(x => x.pipe(plumber()))
}

exports.css = css
exports.cssNoFail = cssNoFail
