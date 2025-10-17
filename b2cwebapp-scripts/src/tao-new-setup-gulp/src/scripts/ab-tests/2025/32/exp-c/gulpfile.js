let gulp = require("gulp");
let browserify = require("browserify");
let source = require("vinyl-source-stream");
let watchify = require("watchify");
let tsify = require("tsify");
let log = require("fancy-log");
let sass = require("gulp-sass");
var vinylpaths = require("vinyl-paths");

let uglify = require("gulp-uglify");
let uglifycss = require("gulp-uglifycss");
let rename = require("gulp-rename");
let sourcemaps = require("gulp-sourcemaps");
let buffer = require("vinyl-buffer");
let clean = require("gulp-rimraf");
let replace = require("gulp-replace");
let concat = require("gulp-concat");
let concatcss = require("gulp-concat-css");
let fs = require("fs");
var del = require("del");
//const sass = require("gulp-sass")(require("sass"));
let offerCSSFile = "./dist/cssOffer.min.css",
  offerJSFile = "./dist/jsOffer.min.js",
  targetOfferTemp = "./targetOffer.temp",
  targetOfferFile = "./dist/targetOffer.txt",
  tempJSFiles = "./dist/*.js",
  tempCSSFiles = "./dist/*.css",
  sassFiles = "./mod/*.scss",
  typescriptFiles = ["./mod/*.ts", "./*/*.ts", "./*.ts"],
  targetDir = "./dist/";

function logMessage(message) {
  log("******************* - Executing task -> " + message);
}

gulp.task("cleanupJS", function () {
  log("Cleaning up JS...");
  return gulp.src(tempJSFiles).pipe(vinylpaths(del));
});

gulp.task("cleanupCSS", function () {
  log("Cleaning up CSS...");
  return gulp.src(tempCSSFiles).pipe(vinylpaths(del));
});

gulp.task("cleanupOffer", function () {
  log("Cleaning up Offer...");
  return gulp.src(targetOfferFile, { allowEmpty: true }).pipe(vinylpaths(del));
});

let watchedBrowserify = watchify(
  browserify({
    basedir: ".",
    cache: {},
    debug: true, // for source map
    entries: ["mod/2025-32-EXP-C-Impl.ts"],
    // tslint:disable-next-line:trailing-comma
    packageCache: {},
    // tslint:disable-next-line:trailing-comma
  }).plugin(tsify)
);

gulp.task("clean-files", function () {
  logMessage("clean-files");
  return gulp.src("dist/*", { read: false }).pipe(clean());
});

function makeBundle() {
  logMessage("make bundle.js with watchify");
  return (
    watchedBrowserify
      .bundle()
      .on("error", log)
      .pipe(source("bundle.js"))
      .pipe(buffer())
      //.pipe(sourcemaps.init({ loadMaps: false }))
      //.pipe(sourcemaps.write("./"))
      .pipe(gulp.dest("dist"))
  );
}

gulp.task("compressJS", function () {
  log("Compressing JavaScript files...");
  var result = gulp
    .src(tempJSFiles)
    .pipe(concat("scripts.js"))
    .pipe(gulp.dest(targetDir))
    .pipe(rename("jsOffer.min.js"))
    .pipe(uglify())
    .pipe(gulp.dest(targetDir));

  return result;
});

gulp.task("styles", function () {
  log("Building CSS files...");
  return gulp
    .src(sassFiles)
    .pipe(sass().on("error", sass.logError))
    .pipe(gulp.dest(targetDir))
    .pipe(gulp.src(tempCSSFiles))
    .pipe(concatcss("styles.css"));
});

gulp.task("compressCSS", function () {
  log("Compressing CSS files...");
  var result = gulp
    .src(tempCSSFiles)
    .pipe(concat("styles.css"))
    .pipe(gulp.dest(targetDir))
    .pipe(rename("cssOffer.min.css"))
    .pipe(
      uglifycss({
        maxLineLen: 80,
        uglyComments: true,
      })
    )
    .pipe(gulp.dest(targetDir));

  return result;
});

gulp.task("createOfferFile", function () {
  log("Creating CSS offer file...");
  return gulp
    .src(targetOfferTemp, { allowEmpty: true })
    .pipe(replace(/STYLE/g, fs.readFileSync(offerCSSFile)))
    .pipe(replace(/SCRIPT/g, fs.readFileSync(offerJSFile)))
    .pipe(rename("targetOffer.txt"))
    .pipe(gulp.dest(targetDir));
});

gulp.task("watch", function () {
  gulp.watch(
    sassFiles,
    gulp.series(
      "cleanupCSS",
      "styles",
      "compressCSS",
      "cleanupOffer",
      "createOfferFile"
    )
  );
  gulp.watch(
    typescriptFiles,
    gulp.series(
      "cleanupJS",
      makeBundle,
      "compressJS",
      "cleanupOffer",
      "createOfferFile"
    )
  );
});

gulp.task(
  "default",
  gulp.series(
    "clean-files",
    "styles",
    "compressCSS",
    makeBundle,
    "compressJS",
    "createOfferFile",
    "watch"
  )
);

gulp.task(
  "bundle",
  gulp.series(
    "clean-files",
    "styles",
    "compressCSS",
    makeBundle,
    "compressJS",
    "createOfferFile",
    "watch"
  )
);
