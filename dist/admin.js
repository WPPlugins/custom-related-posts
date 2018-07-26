var CustomRelatedPosts = typeof CustomRelatedPosts === "object" ? CustomRelatedPosts : {}; CustomRelatedPosts["admin"] =
/******/ (function(modules) { // webpackBootstrap
/******/ 	// The module cache
/******/ 	var installedModules = {};
/******/
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/
/******/ 		// Check if module is in cache
/******/ 		if(installedModules[moduleId]) {
/******/ 			return installedModules[moduleId].exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = installedModules[moduleId] = {
/******/ 			i: moduleId,
/******/ 			l: false,
/******/ 			exports: {}
/******/ 		};
/******/
/******/ 		// Execute the module function
/******/ 		modules[moduleId].call(module.exports, module, module.exports, __webpack_require__);
/******/
/******/ 		// Flag the module as loaded
/******/ 		module.l = true;
/******/
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/
/******/
/******/ 	// expose the modules object (__webpack_modules__)
/******/ 	__webpack_require__.m = modules;
/******/
/******/ 	// expose the module cache
/******/ 	__webpack_require__.c = installedModules;
/******/
/******/ 	// define getter function for harmony exports
/******/ 	__webpack_require__.d = function(exports, name, getter) {
/******/ 		if(!__webpack_require__.o(exports, name)) {
/******/ 			Object.defineProperty(exports, name, { enumerable: true, get: getter });
/******/ 		}
/******/ 	};
/******/
/******/ 	// define __esModule on exports
/******/ 	__webpack_require__.r = function(exports) {
/******/ 		if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 			Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 		}
/******/ 		Object.defineProperty(exports, '__esModule', { value: true });
/******/ 	};
/******/
/******/ 	// create a fake namespace object
/******/ 	// mode & 1: value is a module id, require it
/******/ 	// mode & 2: merge all properties of value into the ns
/******/ 	// mode & 4: return value when already ns object
/******/ 	// mode & 8|1: behave like require
/******/ 	__webpack_require__.t = function(value, mode) {
/******/ 		if(mode & 1) value = __webpack_require__(value);
/******/ 		if(mode & 8) return value;
/******/ 		if((mode & 4) && typeof value === 'object' && value && value.__esModule) return value;
/******/ 		var ns = Object.create(null);
/******/ 		__webpack_require__.r(ns);
/******/ 		Object.defineProperty(ns, 'default', { enumerable: true, value: value });
/******/ 		if(mode & 2 && typeof value != 'string') for(var key in value) __webpack_require__.d(ns, key, function(key) { return value[key]; }.bind(null, key));
/******/ 		return ns;
/******/ 	};
/******/
/******/ 	// getDefaultExport function for compatibility with non-harmony modules
/******/ 	__webpack_require__.n = function(module) {
/******/ 		var getter = module && module.__esModule ?
/******/ 			function getDefault() { return module['default']; } :
/******/ 			function getModuleExports() { return module; };
/******/ 		__webpack_require__.d(getter, 'a', getter);
/******/ 		return getter;
/******/ 	};
/******/
/******/ 	// Object.prototype.hasOwnProperty.call
/******/ 	__webpack_require__.o = function(object, property) { return Object.prototype.hasOwnProperty.call(object, property); };
/******/
/******/ 	// __webpack_public_path__
/******/ 	__webpack_require__.p = "";
/******/
/******/
/******/ 	// Load entry module and return exports
/******/ 	return __webpack_require__(__webpack_require__.s = "./custom-related-posts/assets/js/admin.js");
/******/ })
/************************************************************************/
/******/ ({

/***/ "./custom-related-posts/assets/css/admin/import-xml.scss":
/*!***************************************************************!*\
  !*** ./custom-related-posts/assets/css/admin/import-xml.scss ***!
  \***************************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

eval("// removed by extract-text-webpack-plugin\n\n//# sourceURL=webpack://CustomRelatedPosts.%5Bname%5D/./custom-related-posts/assets/css/admin/import-xml.scss?");

/***/ }),

/***/ "./custom-related-posts/assets/css/admin/metabox.scss":
/*!************************************************************!*\
  !*** ./custom-related-posts/assets/css/admin/metabox.scss ***!
  \************************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

eval("// removed by extract-text-webpack-plugin\n\n//# sourceURL=webpack://CustomRelatedPosts.%5Bname%5D/./custom-related-posts/assets/css/admin/metabox.scss?");

/***/ }),

/***/ "./custom-related-posts/assets/css/admin/spinner.scss":
/*!************************************************************!*\
  !*** ./custom-related-posts/assets/css/admin/spinner.scss ***!
  \************************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

eval("// removed by extract-text-webpack-plugin\n\n//# sourceURL=webpack://CustomRelatedPosts.%5Bname%5D/./custom-related-posts/assets/css/admin/spinner.scss?");

/***/ }),

/***/ "./custom-related-posts/assets/js/admin.js":
/*!*************************************************!*\
  !*** ./custom-related-posts/assets/js/admin.js ***!
  \*************************************************/
/*! exports provided: Metabox */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _admin_import_xml__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./admin/import-xml */ \"./custom-related-posts/assets/js/admin/import-xml.js\");\n/* harmony import */ var _admin_metabox__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./admin/metabox */ \"./custom-related-posts/assets/js/admin/metabox.js\");\n/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, \"Metabox\", function() { return _admin_metabox__WEBPACK_IMPORTED_MODULE_1__[\"default\"]; });\n\n\n\n\n\n\n//# sourceURL=webpack://CustomRelatedPosts.%5Bname%5D/./custom-related-posts/assets/js/admin.js?");

/***/ }),

/***/ "./custom-related-posts/assets/js/admin/import-xml.js":
/*!************************************************************!*\
  !*** ./custom-related-posts/assets/js/admin/import-xml.js ***!
  \************************************************************/
/*! no exports provided */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _css_admin_import_xml_scss__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../css/admin/import-xml.scss */ \"./custom-related-posts/assets/css/admin/import-xml.scss\");\n/* harmony import */ var _css_admin_import_xml_scss__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_css_admin_import_xml_scss__WEBPACK_IMPORTED_MODULE_0__);\n\n\n//# sourceURL=webpack://CustomRelatedPosts.%5Bname%5D/./custom-related-posts/assets/js/admin/import-xml.js?");

/***/ }),

/***/ "./custom-related-posts/assets/js/admin/metabox.js":
/*!*********************************************************!*\
  !*** ./custom-related-posts/assets/js/admin/metabox.js ***!
  \*********************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
eval("__webpack_require__.r(__webpack_exports__);\n/* WEBPACK VAR INJECTION */(function(jQuery) {/* harmony import */ var _css_admin_metabox_scss__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../css/admin/metabox.scss */ \"./custom-related-posts/assets/css/admin/metabox.scss\");\n/* harmony import */ var _css_admin_metabox_scss__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_css_admin_metabox_scss__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var _css_admin_spinner_scss__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../css/admin/spinner.scss */ \"./custom-related-posts/assets/css/admin/spinner.scss\");\n/* harmony import */ var _css_admin_spinner_scss__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_css_admin_spinner_scss__WEBPACK_IMPORTED_MODULE_1__);\n\n\n\njQuery(document).ready(function ($) {\n    if ($('#crp_meta_box').length > 0) {\n        Metabox.initMetaBox();\n    }\n});\n\nvar Metabox = {\n    post_id: undefined,\n    search_term_field: undefined,\n    search_button: undefined,\n    initMetaBox: function initMetaBox() {\n        Metabox.post_id = jQuery('#crp_post').val();\n        Metabox.search_term_field = jQuery('#crp_search_term');\n        Metabox.search_button = jQuery('#crp_search_button');\n\n        Metabox.search_button.on('click', function () {\n            Metabox.searchPosts();\n        });\n        Metabox.search_term_field.on('keydown', function (e) {\n            if (e.keyCode == 13) {\n                e.preventDefault();\n                e.stopPropagation();\n                Metabox.searchPosts();\n            }\n        });\n\n        jQuery('#crp_relations').on('click', '.crp_remove_relation', function () {\n            Metabox.removeRelation(jQuery(this));\n        });\n\n        jQuery('#crp_search_results_table').on('click', 'button', function (e) {\n            e.preventDefault();\n            e.stopPropagation();\n        });\n    },\n    removeRelation: function removeRelation(btn) {\n        var both = btn.hasClass('crp_remove_relation_both'),\n            to = btn.hasClass('crp_remove_relation_to'),\n            from = btn.hasClass('crp_remove_relation_from'),\n            post_id = btn.parent('div').data('post');\n\n        if (post_id == undefined) {\n            post_id = btn.parents('tr').data('post');\n\n            if (to) {\n                var title = btn.parents('tr').find('td').first().text();\n                var element = '<div id=\"crp_related_post_' + post_id + '\" data-post=\"' + post_id + '\">' + crp_admin.remove_image_from + title + '</div>';\n                jQuery('#crp_relations_single_from').prepend(element);\n            } else if (from) {\n                var title = btn.parents('tr').find('td').first().text();\n                var element = '<div id=\"crp_related_post_' + post_id + '\" data-post=\"' + post_id + '\">' + title + crp_admin.remove_image_to + '</div>';\n                jQuery('#crp_relations_single_to').prepend(element);\n            }\n        }\n        jQuery('#crp_related_post_' + post_id).remove();\n\n        var data = {\n            action: 'crp_remove_relation',\n            security: crp_admin.nonce,\n            base: Metabox.post_id,\n            target: post_id,\n            from: both || from,\n            to: both || to\n        };\n\n        jQuery.post(crp_admin.ajax_url, data);\n    },\n    searchPosts: function searchPosts() {\n        jQuery('.crp_search_results').slideUp(250);\n        Metabox.search_button.addClass('crp_spinner');\n\n        var search_term = Metabox.search_term_field.val();\n\n        if (search_term.length == 0) {\n            Metabox.search_button.removeClass('crp_spinner');\n            jQuery('#crp_search_results_input').slideDown(500);\n            Metabox.search_term_field.focus();\n        } else {\n            var data = {\n                action: 'crp_search_posts',\n                security: crp_admin.nonce,\n                term: search_term,\n                base: Metabox.post_id\n            };\n\n            jQuery.post(crp_admin.ajax_url, data, function (posts) {\n                Metabox.search_button.removeClass('crp_spinner');\n\n                if (posts.length == 0) {\n                    jQuery('#crp_search_results_none').slideDown(500);\n                    Metabox.search_term_field.focus();\n                } else {\n                    jQuery('#crp_search_results_table').slideDown(500).find('tbody').html(posts);\n                }\n            }, 'html');\n        }\n    },\n    linkTo: function linkTo(post_id) {\n        Metabox.addLink(post_id, false, true);\n        Metabox.disableActions(post_id, false);\n\n        var title = jQuery('#crp_post_' + post_id + '_title').text();\n        var element = '<div id=\"crp_related_post_' + post_id + '\" data-post=\"' + post_id + '\">' + title + crp_admin.remove_image_to + '</div>';\n        jQuery('#crp_relations_single_to').append(element);\n    },\n    linkFrom: function linkFrom(post_id) {\n        Metabox.addLink(post_id, true, false);\n        Metabox.disableActions(post_id, false);\n\n        var title = jQuery('#crp_post_' + post_id + '_title').text();\n        var element = '<div id=\"crp_related_post_' + post_id + '\" data-post=\"' + post_id + '\">' + crp_admin.remove_image_from + title + '</div>';\n        jQuery('#crp_relations_single_from').append(element);\n    },\n    linkBoth: function linkBoth(post_id) {\n        Metabox.addLink(post_id, true, true);\n        Metabox.disableActions(post_id, true);\n\n        // Remove any links that might already exists\n        jQuery('#crp_related_post_' + post_id).remove();\n\n        var title = jQuery('#crp_post_' + post_id + '_title').text();\n        var element = '<tr id=\"crp_related_post_' + post_id + '\" data-post=\"' + post_id + '\"><td>' + title + crp_admin.remove_image_to + '</td><td><div class=\"crp_link\">' + crp_admin.remove_image_both + '</div></td><td>' + crp_admin.remove_image_from + title + '</td></tr>';\n        jQuery('#crp_relations_both').append(element);\n    },\n    disableActions: function disableActions(post_id, both) {\n        jQuery('#crp_post_' + post_id + '_actions').find('button').each(function (index, elem) {\n            if (both || index != 1) {\n                elem.disabled = true;\n            }\n        });\n    },\n    addLink: function addLink(post_id, from, to) {\n        var data = {\n            action: 'crp_link_posts',\n            security: crp_admin.nonce,\n            base: Metabox.post_id,\n            target: post_id,\n            from: from,\n            to: to\n        };\n\n        jQuery.post(crp_admin.ajax_url, data);\n    }\n};\n/* harmony default export */ __webpack_exports__[\"default\"] = (Metabox);\n/* WEBPACK VAR INJECTION */}.call(this, __webpack_require__(/*! jquery */ \"jquery\")))\n\n//# sourceURL=webpack://CustomRelatedPosts.%5Bname%5D/./custom-related-posts/assets/js/admin/metabox.js?");

/***/ }),

/***/ "jquery":
/*!********************************!*\
  !*** external "window.jQuery" ***!
  \********************************/
/*! no static exports found */
/***/ (function(module, exports) {

eval("module.exports = window.jQuery;\n\n//# sourceURL=webpack://CustomRelatedPosts.%5Bname%5D/external_%22window.jQuery%22?");

/***/ })

/******/ });