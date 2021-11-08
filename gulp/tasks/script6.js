'use strict'

const bs = require('./browsersync').bs

let gulp = require('gulp'),
    argv = require('minimist')(process.argv.slice(2)),
    merge = require('merge-stream'),
    uglify = require('gulp-uglify'),
    gulpif = require('gulp-if'),
    sourcemaps = require('gulp-sourcemaps'),
    source = require('vinyl-source-stream'),
    buffer = require('vinyl-buffer'),
    browserify = require('browserify'),
    watchify = require('watchify'),
    babel = require('babelify'),
    rename = require('gulp-rename')

let config = require('../config').script6,
    developmentEnv = argv.development,
    productionEnv = argv.production

function bundle(entryPoint, watch) {
    let bundler = browserify(entryPoint.src, {debug: developmentEnv}).transform(babel)
    if (watch) {
        bundler = watchify(bundler)
    }
    let stream = () => bundler.bundle()
        .on('error', function (err) {
            throw err
        })
        .pipe(source('build.js'))
        .pipe(rename(entryPoint.dest))
        .pipe(buffer())
        .pipe(sourcemaps.init({loadMaps: true}))
        .pipe(gulpif(productionEnv, uglify()))
        .pipe(gulpif(developmentEnv, sourcemaps.write()))
        .pipe(gulp.dest(config.dest))
        .pipe(gulpif(parseInt(process.env.ENABLE_BROWSERSYNC) === 1, bs.reload({stream: true})))
    if (watch) {
        bundler.on('update', function () {
            console.log('-> bundling...')
            return stream()
        })
    }
    return stream()
}

function script6() {
    if (config.entryPoints.length === 0) {
        return gulp.src('.', {allowEmpty: true})
    }
    return merge(config.entryPoints.map(entryPoint => bundle(entryPoint, false)))
}

function script6Watch() {
    if (config.entryPoints.length === 0) {
        return gulp.src('.', {allowEmpty: true})
    }
    return merge(config.entryPoints.map(entryPoint => bundle(entryPoint, true)))
}

exports.script6 = script6
exports.script6Watch = script6Watch
