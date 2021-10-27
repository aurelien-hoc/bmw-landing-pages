'use strict'

let gulp = require('gulp'),
    gulpif = require('gulp-if'),
    svgo = require('gulp-svgo'),
    editxml = require('gulp-xml-transformer'),
    plumber = require('gulp-plumber')

let config = require('../config').local_sprite

/**
 * @param {Element} parent
 * @param {function} filter
 */
function findNode(parent, filter) {
    return parent.childNodes().reduce((c, n) => (c == null) ? (filter(n) ? n : null) : c, null)
}

/**
 * @param {Element} parent
 * @param {string} tag
 */
function findByTag(parent, tag) {
    return findNode(parent, n => n.name() === tag)
}

/**
 * @param {Element} parent
 * @param {string} id
 */
function findById(parent, id) {
    return findNode(parent, n => n.attr('id') && n.attr('id').value() === id)
}

/**
 *
 * @param {Document} doc
 * @param {*} libxmljs
 */
function transformToSymbols(doc, libxmljs) {
    let defs = findByTag(doc.root(), 'defs'),
        pictos = findByTag(doc.root(), 'g')
    for (let source of pictos.find('*')) {
        let picto = libxmljs.Element(doc, 'use'),
            symbol = libxmljs.Element(doc, 'symbol')
        // Attributes
        for (let attr of source.attrs()) {
            if (attr.name() === 'id') {
                symbol.attr('id', attr.value())
            } else {
                picto.attr(attr.name(), attr.value())
            }
        }
        // Dimensions
        let rect = findById(source, 'fond-picto')
        rect.remove()
        symbol.attr('viewBox', '0 0 ' + rect.attr('width').value() + ' ' + rect.attr('height').value())
        picto.attr('width', rect.attr('width').value())
        picto.attr('height', rect.attr('height').value())
        // Finalize
        picto.attr('xlink:href', '#' + symbol.attr('id').value())
        defs.addChild(symbol)
        source.replace(picto)
        for (let child of source.childNodes()) {
            child.remove()
            symbol.addChild(child)
        }
    }
    return doc
}

function makeCondition(filename) {
    return function (file) {
        return file.basename === filename
    }
}

/**
 *
 * @param {Function} wrapper
 * @returns {*}
 */
function local_spriteInternal(wrapper) {
    if (config.src.length === 0) {
        return gulp.src('.', {allowEmpty: true})
    }
    let output = wrapper(gulp.src(config.src))
    let names = [], name, transform, conds = {}
    for (name in config.transforms) {
        if (config.transforms.hasOwnProperty(name)) {
            conds[name] = makeCondition(name)
            names.push(name)
        }
    }
    for (name of names) {
        for (transform of config.transforms[name].before) {
            output = output.pipe(gulpif(conds[name], transform === 'toSymbols' ? editxml(transformToSymbols) : editxml(transform)))
        }
    }
    output = output.pipe(svgo({
        plugins: [{
            cleanupIDs: {
                cleanup: true,
                minify: false,
            },
        }, {inlineStyles: false}, {convertShapeToPath: false}],
    }))
    for (name of names) {
        for (transform of config.transforms[name].after) {
            output = output.pipe(gulpif(conds[name], editxml(transform)))
        }
    }
    return output.pipe(gulp.dest(config.dest))
}

function local_sprite() {
    return local_spriteInternal(x => x)
}

function local_spriteNoFail() {
    return local_spriteInternal(x => x.pipe(plumber()))
}

exports.local_sprite = local_sprite
exports.local_spriteNoFail = local_spriteNoFail
