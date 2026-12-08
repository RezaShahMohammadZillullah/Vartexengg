/* ============================================================
   Vartex Engineering - Content Protection Script
   www.vartexengg.com
   ------------------------------------------------------------
   What this script blocks:
     1. Right-click (context menu)
     2. Text selection (mouse & keyboard)
     3. Copy / Cut (Ctrl+C, Ctrl+X, context menu copy)
     4. Drag & drop of content/images
     5. Common inspection shortcuts:
          F12, Ctrl+U, Ctrl+S, Ctrl+Shift+I / J / C
   ------------------------------------------------------------
   HOW TO INSTALL (choose ONE method):

   METHOD A - Single include (recommended):
     Copy this file next to your HTML pages, then add BEFORE
     the closing </body> tag of every page:
       <script src="protect.js"></script>

   METHOD B - Direct paste:
     Copy the whole content of this file into a <script>...</script>
     block before </body> in every HTML page.

   NOTE: This deters casual copying. A technically skilled
   visitor can still view source via browser developer tools.
   True content protection requires server-side measures.
   ============================================================ */

(function () {
    'use strict';

    /* ---- 1. Disable right-click context menu ---- */
    document.addEventListener('contextmenu', function (e) {
        e.preventDefault();
        return false;
    });

    /* ---- 2. Disable text selection ---- */
    document.addEventListener('selectstart', function (e) {
        e.preventDefault();
        return false;
    });

    /* Also block selection via mousedown on images & text */
    document.addEventListener('mousedown', function (e) {
        if (e.detail === 2) { e.preventDefault(); }   // double-click select
    });

    /* ---- 3. Disable copy / cut / paste shortcut ---- */
    document.addEventListener('copy', function (e) {
        e.preventDefault();
        return false;
    });
    document.addEventListener('cut', function (e) {
        e.preventDefault();
        return false;
    });

    /* ---- 4. Disable dragging of images/links/text ---- */
    document.addEventListener('dragstart', function (e) {
        e.preventDefault();
        return false;
    });

    /* ---- 5. Block common "view source / inspect" shortcuts ---- */
    document.addEventListener('keydown', function (e) {
        var k = e.keyCode;
        // F12
        if (k === 123) { e.preventDefault(); return false; }
        // Ctrl+U (view source), Ctrl+S (save page), Ctrl+A (select all)
        if (e.ctrlKey && (k === 85 || k === 83 || k === 65)) {
            e.preventDefault(); return false;
        }
        // Ctrl+Shift+I / J / C (devtools)
        if (e.ctrlKey && e.shiftKey && (k === 73 || k === 74 || k === 67)) {
            e.preventDefault(); return false;
        }
    });

})();
