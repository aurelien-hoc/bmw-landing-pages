// ==========================================================================
// Gulp tasks
// ==========================================================================

const {series, parallel} = require('gulp')

const {clean} = require('./gulp/tasks/clean')
const {cms} = require('./gulp/tasks/cms')
const {copy} = require('./gulp/tasks/copy')
const {css} = require('./gulp/tasks/css')
const {img} = require('./gulp/tasks/img')
const {script} = require('./gulp/tasks/script')
const {script6, script6Watch} = require('./gulp/tasks/script6')
const {svg_sprite} = require('./gulp/tasks/svg_sprite')
const {local_sprite} = require('./gulp/tasks/local_sprite')
const {templates} = require('./gulp/tasks/templates')
const {browsersync} = require('./gulp/tasks/browsersync')
const {watcher} = require('./gulp/tasks/watch')

exports.default = series(clean, browsersync, local_sprite, svg_sprite, parallel(series(templates, css), img, script, script6), copy, cms)

exports.clean = clean
exports.cms = cms
exports.copy = copy
exports.css = css
exports.img = img
exports.script = script
exports.script6 = script6
exports.svg_sprite = svg_sprite
exports.templates = templates
exports.watch = series(browsersync, parallel(watcher, script6Watch))
exports.browsersync = browsersync
exports.local_sprite = local_sprite
