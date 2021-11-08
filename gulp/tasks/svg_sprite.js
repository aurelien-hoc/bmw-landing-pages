'use strict'

let gulp = require('gulp'),
    svgSprite = require('gulp-svg-sprite'),
    fs = require('fs'),
    path = require('path'),
    merge = require('merge-stream'),
    plumber = require('gulp-plumber')

let config = require('../config').svg_sprite

let getFolders = function (dir) {
    return fs.existsSync(dir) ? fs.readdirSync(dir)
        .filter(function (file) {
            return fs.statSync(path.join(dir, file)).isDirectory()
        }) : []
}

/**
 *
 * @param {Function} wrapper
 * @returns {*}
 */
function svg_spriteInternal(wrapper) {
    let folders = getFolders(config.srcFolder),
        sprites = config.sprites

    folders = folders.filter(function (folder) {
        return (folder.indexOf('_') !== 0)
    })

    let tasks = folders.map(function (folder) {
        let files = []

        if (sprites.hasOwnProperty(folder)) {
            for (let item of sprites[folder]) {
                files.push(item)
            }
        }

        files.push(path.join(config.srcFolder, folder, '**/*.svg'))

        return wrapper(gulp.src(files))
            .pipe(svgSprite({
                shape: {
                    id: {
                        generator: (name, file) => {
                            const segments = file.path.split(path.sep)
                            return segments.slice(segments.length - 2).join('-').replace('.svg', '')
                        },
                    },
                    transform: [{
                        svgo: {
                            plugins: [{
                                cleanupIDs: {
                                    cleanup: true,
                                    minify: false,
                                },
                            }, {inlineStyles: false}, {convertShapeToPath: false}, {collapseGroups: false}],
                        },
                    }],
                },
                mode: {
                    symbol: {
                        dest: '.',
                        sprite: folder + '.svg',
                    },
                },
                svg: {
                    xmlDeclaration: false,
                    namespaceClassnames: false,
                },
            }))
            .pipe(gulp.dest(config.dest))
    })
    return folders.length ? merge(tasks) : gulp.src(config.srcFolder, {allowEmpty: true})
}

function svg_sprite() {
    return svg_spriteInternal(x => x)
}

function svg_spriteNoFail() {
    return svg_spriteInternal(x => x)
}

exports.svg_sprite = svg_sprite
exports.svg_spriteNoFail = svg_spriteNoFail
