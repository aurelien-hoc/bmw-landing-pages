'use strict'

let gulp = require('gulp'),
    del = require('del')

let config = require('../config').clean

// Clean Output Directory
function clean() {
    return del(config.dest, {force: true})
}

exports.clean = clean
