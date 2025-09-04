'use strict'

let gulp = require('gulp'),
    changed = require('gulp-changed'),
    merge = require('merge-stream'),
    plumber = require('gulp-plumber'),
    rename = require('gulp-rename'),
    deleteEmpty = require('delete-empty')

let config = require('../config').cms

/**
 *
 * @param {Function} wrapper
 * @returns {*}
 */
function cmsInternal(wrapper) {
    let tasks = [],
        extensions = config.extensions
    for (let index in extensions) {
        console.log('Dispatching assets for "' + index + '" CMS extension...')
        tasks.push(
            wrapper(gulp.src(config.extensions[index].src, {'base': config.extensions[index].base}))
                .pipe(changed(config.extensions[index].dest))
                .pipe(gulp.dest(config.extensions[index].dest))
        )
        tasks.push(
            wrapper(gulp.src(config.extensions[index].base + '/' + config.extensions[index].indexFile))
                .pipe(rename('index.html'))
                .pipe(gulp.dest(config.extensions[index].dest))
        )
    }
    return merge(tasks)
}

function cms() {
    return cmsInternal(x => x)
}

function cmsNoFail() {
    return cmsInternal(x => x.pipe(plumber()))
}

exports.cms = cms
exports.cmsNoFail = cmsNoFail
