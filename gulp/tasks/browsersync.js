'use strict'

const bs = require('browser-sync').create()
require('dotenv').config()

/**
 * Task
 */
function browserSync(done) {
    if (parseInt(process.env.ENABLE_BROWSERSYNC) === 1) {
        bs.init({
            server: {
                baseDir: '../html/static/',
            },
        }, done)
    } else {
        done()
    }
}

exports.browsersync = browserSync
exports.bs = bs
