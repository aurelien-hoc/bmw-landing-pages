'use strict'

const bs = require('./browsersync').bs

let gulp = require('gulp'),
    argv = require('minimist')(process.argv.slice(2)),
    fs = require('fs'),
    path = require('path'),
    merge = require('merge-stream'),
    concat = require('gulp-concat'),
    uglify = require('gulp-uglify'),
    gulpif = require('gulp-if'),
    babel = require('gulp-babel'),
    sourcemaps = require('gulp-sourcemaps'),
    plumber = require('gulp-plumber')

let config = require('../config').script,
    developmentEnv = argv.development,
    productionEnv = argv.production

let getFolders = function (dir) {
    return fs.existsSync(dir) ? fs.readdirSync(dir)
        .filter(function (file) {
            return fs.statSync(path.join(dir, file)).isDirectory()
        }) : []
}

// Concatenate & Minify Custom JS
/**
 *
 * @param {Function} wrapper
 * @returns {*}
 */
function scriptInternal(wrapper) {
    let folders = getFolders(config.srcFolder),
        scripts = config.scripts

    folders = folders.filter(function (folder) {
        return (folder.indexOf('_') !== 0)
    })

    let tasks = folders.map(function (folder) {
        let files = []

        if (scripts.hasOwnProperty(folder)) {
            for (let item of scripts[folder]) {
                files.push(item)
            }
        }

        files.push(path.join(config.srcFolder, folder, 'vendor/*.js'))
        files.push(path.join(config.srcFolder, folder, '**/*.js'))

        return wrapper(gulp.src(files))
            .pipe(gulpif(developmentEnv, sourcemaps.init()))
            .pipe(concat(folder + '.js', {newLine: ';'}))
            .pipe(gulpif(folder === 'main', babel({
                presets: ['@babel/preset-env'],
                plugins: [
                    'babel-plugin-loop-optimizer',
                    ['@babel/plugin-transform-runtime', {helpers: false, regenerator: false}],
                    '@babel/plugin-proposal-class-properties',
                ],
            })))
            .pipe(gulpif(productionEnv, uglify()))
            .pipe(gulpif(developmentEnv, sourcemaps.write()))
            .pipe(gulp.dest(config.dest))
            .pipe(gulpif(parseInt(process.env.ENABLE_BROWSERSYNC) === 1, bs.reload({stream: true})))
    })
    return folders.length ? merge(tasks) : gulp.src(config.srcFolder, {allowEmpty: true})
}

function script() {
    return scriptInternal(x => x)
}

function scriptNoFail() {
    return scriptInternal(x => x.pipe(plumber()))
}

exports.script = script
exports.scriptNoFail = scriptNoFail
