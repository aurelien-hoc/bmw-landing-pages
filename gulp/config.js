'use strict'

// Configurations :
let project = {},
    argv = require('minimist')(process.argv.slice(2))
project.dest = './html/static'
project.cmsRoot = './html/static'
project.extensions = {
    star: './html/static',
}

let useMinified = argv.production ? function (path) {
    return path.replace(/\\.js$/, 'min.js')
} : function (path) {
    return path
}

module.exports = {
    clean: {
        dest: [
            project.dest,
        ].concat((function () {
            let paths = []
            for (let name in project.extensions) {
                if (project.extensions.hasOwnProperty(name)) {
                    paths.push(project.cmsRoot + project.extensions[name])
                }
            }
            return paths
        })()),
    },
    copy: [{
        src: [
            './src/*.html',
            './src/fonts/**/*',
            './src/**/*.mp4',
            './src/**/*.svg',
            './src/**/*.json',
            './src/**/*.pdf',
            './src/placeholders/*.css',
            '!./src/img/svg_sprite/**/*.svg',
        ],
        base: './src',
        dest: project.dest,
    }],
    css: {
        src: './src/sass/**/*.scss',
        dest: project.dest + '/css/',
        disablePurge: true,
        contentForPurgeCSS: [
            './src/templates/!(index).twig',
            './src/templates/!(poc)/**/*.twig',
            './src/es6/**/*.js',
            './src/svg_sprite/**/*.svg',
            './src/js/**/*.js',
            project.dest + '/!(index).html',
            project.dest + '/!(poc)/*.html',
        ],
    },
    img: {
        src: [
            './src/**/*.jpeg',
            './src/**/*.jpg',
            './src/**/*.png',
            './src/**/*.gif',
            './src/**/*.svg',
            './src/**/*.ico',
            '!./src/svg_sprite/**/*.svg',
        ],
        dest: project.dest,
    },
    script: {
        srcFolder: './src/js',
        scripts: {
            vendor: [
                './node_modules/regenerator-runtime/runtime.js',
            ],
            resizeHost: [
                './node_modules/iframe-resizer/js/iframeResizer.js',
            ],
            resizeGuest: [
                './node_modules/iframe-resizer/js/iframeResizer.contentWindow.js',
            ],
            three: [
                './src/js/three/three.min.js',
            ],
            panolens: [
                './src/js/panolens/panolens.min.js',
            ],
        },
        dest: project.dest + '/js',
    },
    script6: {
        entryPoints: [
            {
                'src': './src/es6/init.js',
                'dest': './main.js',
            },
        ],
        dest: project.dest + '/js',
    },
    svg_sprite: {
        srcFolder: './src/svg_sprite/',
        sprites: {
            sprite: './src/svg_sprite/**/*.svg',
        },
        dest: project.dest + '/img',
    },
    templates: {
        src: [
            './src/templates/**/*.twig',
            '!./src/templates/partials/**/*.twig',
            '!./src/templates/layouts/**/*.twig',
            '!./src/templates/data-placeholders/**/*.twig',
            '!./src/templates/form/**/*.twig',
            '!./src/templates/fluid_styled_content/**/*.twig',
            '!./src/templates/star_styled_content/**/*.twig',
        ],
        src_watch: './src/templates/**/*.twig',
        dest: project.dest,
    },
    cms: {
        extensions: {
            'landing-pages-ix-i4': {
                src: [
                    project.dest + '/css/*',
                    project.dest + '/fonts/**',
                    project.dest + '/js/*.js',
                    project.dest + '/img/*',
                    project.dest + '/img/**/*',
                    project.dest + '/svg_sprite/icons/mode-*.svg',
                ],
                base: project.dest,
                dest: project.cmsRoot + project.extensions['landing-pages-ix-i4'],
            },
        },
    },
    local_sprite: {
        src: [],
        transforms: {},
        dest: project.dest + '/img',
    },
    static_dest: project.dest,
}
