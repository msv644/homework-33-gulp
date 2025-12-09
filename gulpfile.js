const { src, dest, series, watch} = require('gulp');

const scss = require('gulp-sass')(require('sass'));
const autoprefixer = require('gulp-autoprefixer');
const cssMinify = require('gulp-clean-css'); 
const jsMinify = require('gulp-terser');
const sourcemaps = require('gulp-sourcemaps');



function styles() {
return src('./frontend/src/styles/**/*.scss')
    .pipe(scss().on("error", scss.logError))  
    .pipe(autoprefixer({
  browsers: ['last 2 versions'],
  cascade: false
}))
    .pipe( cssMinify() )
    .pipe(sourcemaps.write('.'))
    .pipe( dest('./frontend/dist/styles/'))

}


function scripts() {
    return src('./frontend/src/scripts/**/*.js')
        .pipe( jsMinify() )
        .pipe( dest('./frontend/dist/scripts/') )
}

function watchTask() {
    watch(
        ['./frontend/src/styles/**/*.scss', './frontend/src/scripts/**/*.js'],
        series(styles, scripts)
    )
}

exports.default = series(styles, scripts, watchTask)