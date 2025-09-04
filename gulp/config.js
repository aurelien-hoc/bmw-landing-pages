'use strict'

// Configurations :
let project = {},
    argv = require('minimist')(process.argv.slice(2))
project.dest = './html/landings'
project.cmsRoot = './html'
project.extensions = {
    'mybmwapp': '/mybmwapp',
    'LP-BMW-VO': '/LP-BMW-VO',
    'hub-sf-page-assurance': '/hub-sf-page-assurance',
    'hub-sf-page-assurance-vo': '/hub-sf-page-assurance-vo',
    'hub-sf-page-solutions-financement-vo': '/hub-sf-page-solutions-financement-vo',
    'hub-sf-page-loa': '/hub-sf-page-loa',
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
                    console.log(project.cmsRoot + project.extensions[name])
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
        ],
        src_watch: './src/templates/**/*.twig',
        dest: project.dest,
    },
    cms: {
        extensions: {
            'mybmwapp': {
                src: [
                    project.dest + '/Landing_MyBMWApp.html',
                    project.dest + '/css/*',
                    project.dest + '/fonts/**',
                    project.dest + '/js/*.js',
                    project.dest + '/img/*',
                    project.dest + '/img/mybmwapp/*',
                    project.dest + '/svg_sprite/icons/mode-*.svg',
                ],
                base: project.dest,
                dest: project.cmsRoot + project.extensions['mybmwapp'],
                indexFile: 'Landing_MyBMWApp.html'
            },
            'LP-BMW-VO': {
                src: [
                    project.dest + '/Landing_VO.html',
                    project.dest + '/css/*',
                    project.dest + '/fonts/**',
                    project.dest + '/js/*.js',
                    project.dest + '/img/*',
                    project.dest + '/img/vo/*',
                    project.dest + '/img/u06/u06-v2-b2b-mobile.jpg*',
                    project.dest + '/svg_sprite/icons/mode-*.svg',
                ],
                base: project.dest,
                dest: project.cmsRoot + project.extensions['LP-BMW-VO'],
                indexFile: 'Landing_VO.html',
            },
            'hub-sf-page-assurance': {
                src: [
                    project.dest + '/Landing_VO.html',
                    project.dest + '/css/*',
                    project.dest + '/fonts/**',
                    project.dest + '/js/*.js',
                    project.dest + '/img/*',
                    project.dest + '/img/assurance/*',
                    project.dest + '/svg_sprite/icons/mode-*.svg',
                ],
                base: project.dest,
                dest: project.cmsRoot + project.extensions['hub-sf-page-assurance'],
                indexFile: 'Landing_page_assurance.html',
            },
            'hub-sf-page-assurance-vo': {
                src: [
                    project.dest + '/Landing_page_assurance_vo.html',
                    project.dest + '/css/*',
                    project.dest + '/fonts/**',
                    project.dest + '/js/*.js',
                    project.dest + '/img/*',
                    project.dest + '/img/assurance/*',
                    project.dest + '/svg_sprite/icons/mode-*.svg',
                ],
                base: project.dest,
                dest: project.cmsRoot + project.extensions['hub-sf-page-assurance-vo'],
                indexFile: 'Landing_page_assurance_vo.html',
            },
            'hub-sf-page-solutions-financement-vo': {
                src: [
                    project.dest + '/Landing_page_solutions_financement_vo.html',
                    project.dest + '/css/*',
                    project.dest + '/fonts/**',
                    project.dest + '/js/*.js',
                    project.dest + '/img/*',
                    project.dest + '/img/assurance/*',
                    project.dest + '/svg_sprite/icons/mode-*.svg',
                ],
                base: project.dest,
                dest: project.cmsRoot + project.extensions['hub-sf-page-solutions-financement-vo'],
                indexFile: 'Landing_page_solutions_financement_vo.html',
            },
            'hub-sf-page-loa': {
                src: [
                    project.dest + '/Landing_page_LOA.html',
                    project.dest + '/css/*',
                    project.dest + '/fonts/**',
                    project.dest + '/js/*.js',
                    project.dest + '/img/*',
                    project.dest + '/img/LOA/*',
                ],
                base: project.dest,
                dest: project.cmsRoot + project.extensions['hub-sf-page-loa'],
                indexFile: 'Landing_page_LOA.html',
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
