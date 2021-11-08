'use strict'

const {watch} = require('gulp')
let config = require('../config')

const {cmsNoFail} = require('./cms')
const {copyNoFail} = require('./copy')
const {cssNoFail} = require('./css')
const {imgNoFail} = require('./img')
const {scriptNoFail} = require('./script')
const {svg_spriteNoFail} = require('./svg_sprite')
const {local_spriteNoFail} = require('./local_sprite')
const {templatesNoFail} = require('./templates')


function watcher() {

    // copy
    watch([].concat(...config.copy.map(c => c.src)), copyNoFail)

    // css
    watch([config.css.src, config.templates.dest + '/**/*.html'], cssNoFail)

    // img
    watch(config.img.src, imgNoFail)

    // script
    watch(config.script.srcFolder + '/**/*.js', scriptNoFail)

    // templates
    watch(config.templates.src_watch, templatesNoFail)

    // svg-sprite
    watch(config.svg_sprite.srcFolder + '/**/*.svg', svg_spriteNoFail)

    // local-sprite
    watch(config.local_sprite.src, local_spriteNoFail)

    // cms
    watch(config.static_dest + '/**/*', cmsNoFail)
}

exports.watcher = watcher
