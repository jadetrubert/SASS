const { src, dest, parallel, watch } = require("gulp");
const gulpSass = require("gulp-sass")(require("sass"));
const imagemin = require("gulp-imagemin");
const uglify = require("gulp-uglify");
const rename = require("gulp-rename");

const paths = {
    styles: {
        src: "scss/main.scss",
        dest: "."
    },
    images: {
        src: "FrontEnd M16 - images(2)/images/**/*.{jpg,jpeg,png,gif,svg}",
        dest: "dist/images"
    },
    scripts: {
        src: "src/js/**/*.js",
        dest: "dist/js"
    }
};

function compileSass() {
    return src(paths.styles.src)
        .pipe(gulpSass({ outputStyle: "compressed" }).on("error", gulpSass.logError))
        .pipe(rename("styles.css"))
        .pipe(dest(paths.styles.dest));
}

function compressImages() {
    return src(paths.images.src, { allowEmpty: true })
        .pipe(imagemin())
        .pipe(dest(paths.images.dest));
}

function compressScripts() {
    return src(paths.scripts.src, { allowEmpty: true })
        .pipe(uglify())
        .pipe(dest(paths.scripts.dest));
}

function watchFiles() {
    watch("scss/**/*.scss", compileSass);
    watch(paths.images.src, compressImages);
    watch(paths.scripts.src, compressScripts);
}

exports.sass = compileSass;
exports.images = compressImages;
exports.scripts = compressScripts;
exports.watch = watchFiles;
exports.default = parallel(compileSass, compressImages, compressScripts);
