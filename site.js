/*
 * COMEDY.EXE — content + shell behaviour.
 * Renders everything in site-data.js into the pages, and owns the Win95
 * touches that aren't window management (that's desktop.js): pixel icons,
 * message boxes, the boot screen, display settings.
 */
(function () {
  'use strict';

  var SITE = window.SITE || { clips: [], shorts: [], shows: [], socials: {}, tags: {} };
  var DISPLAY_KEY = 'comedy-display';
  var BOOT_KEY = 'comedy-boot';
  var root = document.documentElement;
  root.classList.add('js');

  function $(sel, ctx) {
    return (ctx || document).querySelector(sel);
  }

  function $$(sel, ctx) {
    return Array.prototype.slice.call((ctx || document).querySelectorAll(sel));
  }

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function reducedMotion() {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  function readStore(store, key) {
    try {
      return store.getItem(key);
    } catch (e) {
      return null;
    }
  }

  function writeStore(store, key, value) {
    try {
      store.setItem(key, value);
    } catch (e) {}
  }

  function beep(freq, dur) {
    if (window.ComedyDesktop && window.ComedyDesktop.beep) window.ComedyDesktop.beep(freq, dur);
  }

  /* ---------- derived data ---------- */

  function isNumberedSet(clip) {
    return typeof clip.set === 'number';
  }

  var setCount = SITE.clips.reduce(function (max, clip) {
    return isNumberedSet(clip) && clip.set > max ? clip.set : max;
  }, 0);

  /** Shows are numbered too, so the count is the highest number, not how many are listed. */
  var producedCount = (SITE.produced || []).reduce(function (max, show) {
    return show.number > max ? show.number : max;
  }, 0);

  var mostComics = (SITE.produced || []).reduce(function (max, show) {
    return show.comics > max ? show.comics : max;
  }, 0);

  function clipLabel(clip) {
    return isNumberedSet(clip) ? 'Set #' + clip.set : String(clip.set);
  }

  function clipHeading(clip) {
    if (clip.title === clipLabel(clip)) return clip.title;
    return clip.title + ' (' + (isNumberedSet(clip) ? '#' : '') + clip.set + ')';
  }

  function clipVenue(clip) {
    return clip.venue || (SITE.rooms && SITE.rooms[clip.room]) || '';
  }

  function findClipById(id) {
    for (var i = 0; i < SITE.clips.length; i++) {
      if (SITE.clips[i].id === id) return SITE.clips[i];
    }
    return null;
  }

  function findClip(set) {
    var want = String(set).toLowerCase();
    for (var i = 0; i < SITE.clips.length; i++) {
      if (String(SITE.clips[i].set).toLowerCase() === want) return SITE.clips[i];
    }
    return null;
  }

  function latestClip() {
    return findClip(setCount) || SITE.clips[0] || null;
  }

  function lengthSeconds(clip) {
    if (!clip.length) return 0;
    return clip.length.split(':').reduce(function (total, part) {
      return total * 60 + Number(part);
    }, 0);
  }

  /* ---------- pixel icons ---------- */

  var PALETTE = {
    k: '#000000', w: '#ffffff', g: '#808080', s: '#c0c0c0', n: '#000080', b: '#0000ff',
    c: '#00ffff', t: '#008080', r: '#ff0000', m: '#800000', y: '#ffff00', o: '#808000',
    l: '#00ff00', d: '#008000',
    h: '#eab38a', a: '#9a6530', e: '#6e431c', i: '#d2a56a', j: '#a87c44',
    p: '#ff7ac0', q: '#ffd6ec', u: '#9440d0', v: '#2a3fa0', x: '#4b4a9c'
  };

  // 16×16, one character per pixel, '.' is transparent.
  var ICONS = {
    mic: [
      '......kkkk......', '.....kssswk.....', '....kswswswk....', '....ksgsgsgk....',
      '....kswswswk....', '....ksgsgsgk....', '.....kssssk.....', '......kkkk......',
      '......kggk......', '......kggk......', '......kggk......', '......kggk......',
      '......kggk......', '....kkkggkkk....', '...kssssssssk...', '...kkkkkkkkkk...'
    ],
    doc: [
      '..kkkkkkkkk.....', '..kwwwwwwwkk....', '..kwwwwwwwkwk...', '..kwwwwwwwkkkk..',
      '..kwwwwwwwwwwk..', '..kwnnnnnnnwwk..', '..kwwwwwwwwwwk..', '..kwnnnnnnnnwk..',
      '..kwwwwwwwwwwk..', '..kwnnnnnnwwwk..', '..kwwwwwwwwwwk..', '..kwnnnnnnnnwk..',
      '..kwwwwwwwwwwk..', '..kwwwwwwwwwwk..', '..kkkkkkkkkkkk..', '................'
    ],
    film: [
      '................', 'kkkkkkkkkkkkkkkk', 'kwkkwkkwkkwkkwkk', 'kkkkkkkkkkkkkkkk',
      'knnnnnnnnnnnnnnk', 'knnnnnnwnnnnnnnk', 'knnnnnnwwnnnnnnk', 'knnnnnnwwwnnnnnk',
      'knnnnnnwwwwnnnnk', 'knnnnnnwwwnnnnnk', 'knnnnnnwwnnnnnnk', 'knnnnnnwnnnnnnnk',
      'kkkkkkkkkkkkkkkk', 'kwkkwkkwkkwkkwkk', 'kkkkkkkkkkkkkkkk', '................'
    ],
    phone: [
      '....kkkkkkkk....', '...kkkkggkkkk...', '...kcccccccck...', '...kcccccccck...',
      '...kccrccccck...', '...kccrrcccck...', '...kccrrrccck...', '...kccrrrrcck...',
      '...kccrrrccck...', '...kccrrcccck...', '...kccrccccck...', '...kcccccccck...',
      '...kcccccccck...', '...kkkkkkkkkk...', '...kkkkwwkkkk...', '....kkkkkkkk....'
    ],
    calendar: [
      '................', '.kkkkkkkkkkkkkk.', '.krrrrrrrrrrrrk.', '.krrrrrrrrrrrrk.',
      '.kkkkkkkkkkkkkk.', '.kwwwwwwwwwwwwk.', '.kwkkwkkwkkwkwk.', '.kwwwwwwwwwwwwk.',
      '.kwkkwrrwkkwkwk.', '.kwwwwwwwwwwwwk.', '.kwkkwkkwkkwwwk.', '.kwwwwwwwwwwwwk.',
      '.kwwwwwwwwwwwwk.', '.kkkkkkkkkkkkkk.', '..gggggggggggggg', '................'
    ],
    mail: [
      '................', '................', '................', 'kkkkkkkkkkkkkkkk',
      'kwkwwwwwwwwwwkwk', 'kwwkwwwwwwwwkwwk', 'kwwwkwwwwwwkwwwk', 'kwwwwkwwwwkwwwwk',
      'kwwwwwkkkkwwwwwk', 'kwwwkwwwwwwkwwwk', 'kwwkwwwwwwwwkwwk', 'kwkwwwwwwwwwwkwk',
      'kkkkkkkkkkkkkkkk', '................', '................', '................'
    ],
    folder: [
      '................', '................', '.kkkkk..........', 'kyyyyyk.........',
      'kyyyyyykkkkkkkk.', 'kyyyyyyyyyyyyok.', 'kyyyyyyyyyyyyok.', 'kyyyyyyyyyyyyok.',
      'kyyyyyyyyyyyyok.', 'kyyyyyyyyyyyyok.', 'kyyyyyyyyyyyyok.', 'kyyyyyyyyyyyyok.',
      'kyoooooooooooook', 'kkkkkkkkkkkkkkk.', '................', '................'
    ],
    clipboard: [
      '......kkkk......', '.kkkkkssskkkkk..', '.kookssssskook..', '.kookkkkkkkook..',
      '.kowwwwwwwwwok..', '.kowdwwwwwwwok..', '.kowwdwnnnnwok..', '.kowwwwwwwwwok..',
      '.kowdwwwwwwwok..', '.kowwdwnnnnwok..', '.kowwwwwwwwwok..', '.kowrwwwwwwwok..',
      '.kowwrwnnnnwok..', '.kowwwwwwwwwok..', '.kooooooooooook.', '.kkkkkkkkkkkkkk.'
    ],
    computer: [
      '..kkkkkkkkkkkk..', '..kssssssssssk..', '..ksnnnnnnnnsk..', '..ksnlnnnnnnsk..',
      '..ksnllnnnnnsk..', '..ksnlnnnnnnsk..', '..ksnnnnnnnnsk..', '..kssssssssssk..',
      '..kkkkkkkkkkkk..', '.....kssssk.....', '..kkkkkkkkkkkk..', '.kssssssssssssk.',
      '.kswswswswswssk.', '.kssssssssssssk.', '.kkkkkkkkkkkkkk.', '................'
    ],
    play: [
      '................', '................', '................', '..rrrrrrrrrrrr..',
      '.rrrrrrrrrrrrrr.', '.rrrrrwrrrrrrrr.', '.rrrrrwwrrrrrrr.', '.rrrrrwwwrrrrrr.',
      '.rrrrrwwwwrrrrr.', '.rrrrrwwwrrrrrr.', '.rrrrrwwrrrrrrr.', '.rrrrrwrrrrrrrr.',
      '.rrrrrrrrrrrrrr.', '..rrrrrrrrrrrr..', '................', '................'
    ],
    camera: [
      '................', '................', '....kkkk........', '.kkkkkkkkkkkkkk.',
      '.ksssssssssyysk.', '.kssskkkkkksssk.', '.ksskcccccckssk.', '.ksskcwwccckssk.',
      '.ksskcwcccckssk.', '.ksskcccccckssk.', '.kssskkkkkksssk.', '.kssssssssssssk.',
      '.kkkkkkkkkkkkkk.', '................', '................', '................'
    ],
    terminal: [
      '................', 'kkkkkkkkkkkkkkkk', 'knnnnnnnnnnnsssk', 'kkkkkkkkkkkkkkkk',
      'kkkkkkkkkkkkkkkk', 'kklkkkkkkkkkkkkk', 'kkklkkkkkkkkkkkk', 'kkkklkkkkkkkkkkk',
      'kkklkkkkkkkkkkkk', 'kklkkkllllkkkkkk', 'kkkkkkkkkkkkkkkk', 'kkkkkkkkkkkkkkkk',
      'kkkkkkkkkkkkkkkk', 'kkkkkkkkkkkkkkkk', '................', '................'
    ],
    saber: [
      '..............ll', '.............lll', '............lll.', '...........lll..',
      '..........lll...', '.........lll....', '........lll.....', '.......lll......',
      '......lll.......', '.....lll........', '....kkk.........', '...kgsk.........',
      '..kgsk..........', '.kgsk...........', 'kgsk............', 'kkk.............'
    ],
    duck: [
      '................', '................', '................', '.....kkkk.......',
      '....kddddk......', '...kddwkddk.....', '.yyykddddk......', '....kddddkkkkk..',
      '...kwwwwooooook.', '..koooooooooook.', '..kooooossssook.', '...koooooooook..',
      '....kkkkkkkkk...', '......y..y......', '.....yy.yy......', '................'
    ],
    cards: [
      '................', '..kkkkkkkk......', '..kwwwwwwk......', '..kwrwwwwkkkkk..',
      '..kwwwwwwkwwwk..', '..kwwrrwwkwkwk..', '..kwrrrrwkwwwk..', '..kwwrrwwkwkwk..',
      '..kwwwwwwkkkwk..', '..kwwwwrwkkkwk..', '..kkkkkkkkwkwk..', '......kwwwwwwk..',
      '......kkkkkkkk..', '................', '................', '................'
    ],
    speaker: [
      '................', '................', '................', '................',
      '......kk........', '.....ksk..k.....', '.kkkkssk...k....', '.kssgssk.k..k...',
      '.kssgssk.k..k...', '.kkkkssk...k....', '.....ksk..k.....', '......kk........',
      '................', '................', '................', '................'
    ],
    drum: [
      '.oo..........oo.', '..oo........oo..', '...oo......oo...', '....oo....oo....',
      '..kkkkokkokkkk..', '.kwwwwwwwwwwwwk.', '.kkwwwwwwwwwwkk.', '.krkkkkkkkkkkrk.',
      '.kyrrryyrrryyrk.', '.kryryrryryrryk.', '.krryrrrryrrrrk.', '.kyyyyyyyyyyyyk.',
      '.kkrrrrrrrrrrkk.', '..kkkkkkkkkkkk..', '................', '................'
    ],
    heckle: [
      '................', '..kkkkkkkkkkkk..', '.kwwwwwwwwwwwwk.', '.kwwwwwrrwwwwwk.',
      '.kwwwwwrrwwwwwk.', '.kwwwwwrrwwwwwk.', '.kwwwwwrrwwwwwk.', '.kwwwwwwwwwwwwk.',
      '.kwwwwwrrwwwwwk.', '.kwwwwwwwwwwwwk.', '..kkkwwkkkkkkk..', '....kwwk........',
      '....kwk.........', '....kk..........', '................', '................'
    ],
    info: [
      '................', '.....kkkkkk.....', '...kkwwwwwwkk...', '..kwwwwbbwwwwk..',
      '.kwwwwwbbwwwwwk.', '.kwwwwwwwwwwwwk.', 'kwwwwwbbbwwwwwwk', 'kwwwwwwbbwwwwwwk',
      'kwwwwwwbbwwwwwwk', 'kwwwwwwbbwwwwwwk', '.kwwwwwbbwwwwwk.', '.kwwwwbbbbwwwwk.',
      '..kwwwwwwwwwwk..', '...kkwwwwwwkk...', '.....kkkkkk.....', '................'
    ],
    warn: [
      '................', '.......kk.......', '......kyyk......', '......kyyk......',
      '.....kyyyyk.....', '.....kykkyk.....', '....kyykkyyk....', '....kyykkyyk....',
      '...kyyykkyyyk...', '...kyyykkyyyk...', '..kyyyyyyyyyyk..', '..kyyyykkyyyyk..',
      '.kyyyyykkyyyyyk.', '.kyyyyyyyyyyyyk.', '.kkkkkkkkkkkkkk.', '................'
    ],
    error: [
      '................', '.....kkkkkk.....', '...kkrrrrrrkk...', '..krrrrrrrrrrk..',
      '.krrwwrrrrwwrrk.', '.krrrwwrrwwrrrk.', 'krrrrrwwwwrrrrrk', 'krrrrrrwwrrrrrrk',
      'krrrrrrwwrrrrrrk', 'krrrrrwwwwrrrrrk', '.krrrwwrrwwrrrk.', '.krrwwrrrrwwrrk.',
      '..krrrrrrrrrrk..', '...kkrrrrrrkk...', '.....kkkkkk.....', '................'
    ]
  };

  // The front row: 16×16 from behind, plus the pixels that change when they turn round.
  var CAST = {
    bill: {
      back: [
        '................', '.....bbbbbb.....', '....bbbbbbbb....', 'ww.bbbbbbbbbb.ww',
        'wwwbbbbbbbbbbwww', '.wwbbbbbbbbbbww.', '...bbbbbbbbbb...', '....bbbbbbbb....',
        '....hhhhhhhh....', '....hhhhhhhh....', '.....hhhhhh.....', '..vvvvvvvvvvvv..',
        '.vvrrvvvvvvrrvv.', 'vvwwrrvvvvrrwwvv', 'vvvvwwrrrrwwvvvv', 'vvvvvvwwwwvvvvvv'
      ],
      face: ['5,6hhhhhh', '4,7hhhhhhhh', '6,7k', '9,7k', '6,9kkkk']
    },
    fairy: {
      back: [
        '................', '......hhhh......', '.....hhhhhh.....', '....hhhhhhhh....',
        '....hhhhhhhh....', '....hhhhhhhh....', '.pp.hhhhhhhh.pp.', 'pqqp.hhhhhh.pqqp',
        'pqqqp.hhhh.pqqqp', 'pqqqqpwwwwpqqqqp', '.pqqqqqwwqqqqqp.', '..pqqqqwwqqqqp..',
        '.pqqqpwwwwpqqqp.', 'pqqqpwwwwwwpqqqp', '.ppp.wwwwww.ppp.', '...pppppppppp...'
      ],
      face: ['5,4kk', '9,4kk', '7,4kk', '6,7kkkk', '6,10wwww', '5,11wwwwww', '6,11bb', '8,11bb']
    },
    gary: {
      back: [
        '................', '.....yyyyyy.....', '....yyyyyyyy....', '...yyyyyyyyyy...',
        '...yyyyyyyyyy...', '...yyyyyyyyyy...', '...yyyyyyyyyy...', '....yyyyyyyy....',
        '.....yyyyyy.....', '......uuuu......', '.yy.uuuuuuuu.yy.', '.yyuuuuuuuuuuyy.',
        '..uuuuuuuuuuuu..', '....uuuuuuuu....', '....uuuuuuuu....', '....uuuuuuuu....'
      ],
      face: ['5,2ww', '9,2ww', '5,3wk', '9,3kw', '4,5rrrrrrrr', '4,6rmmmmmmr', '5,7rrrrrr']
    },
    owl: {
      back: [
        '................', '..aa........aa..', '..aaa......aaa..', '..aaaaaaaaaaaa..',
        '..aaaaaaaaaaaa..', '..aaaaaaaaaaaa..', '..aaaaaaaaaaaa..', '..aaaaaaaaaaaa..',
        '...aaaaaaaaaa...', '..eaaaaaaaaaae..', '.eeaeaeaeaeaeee.', '.eeaaeaaeaaeaee.',
        '.eeaeaeaeaeaeee.', '.eeaaeaaeaaeaee.', '..eaaaaaaaaaae..', '...aaaaaaaaaa...'
      ],
      face: ['4,4www', '9,4www', '3,5wwwww', '8,5wwwww', '5,5k', '10,5k', '4,6www', '9,6www', '7,7yy', '7,8yy', '5,10iiiiii', '5,11iiiiii', '5,12iiiiii', '6,13iiii']
    },
    ghost: {
      back: [
        '................', '.....wwwwww.....', '....wwwwwwww....', '...wwwwwwwwws...',
        '...wwwwwwwwws...', '...wwwwwwwwws...', '...wwwwwwwwws...', '...wwwwwwwwws...',
        '..wwwwwwwwwwws..', '..wwwwwwwwwwws..', '..wwwwwwwwwwws..', '..wwwwwwwwwwws..',
        '..wwwwwwwwwwws..', '..wwwwwwwwwwws..', '..wwwwwwwwwwws..', '..wwwwwwwwwwws..'
      ],
      face: ['5,4kk', '9,4kk', '5,5kk', '9,5kk', '7,7kk', '6,8kkkk', '7,9kk']
    },
    ford: {
      back: [
        '................', '.....vvvvvv.....', '....vvvvvvvv....', '....vvvvvvvv....',
        '....vvvvvvvv....', '....iiiiiiii....', '...hhhhhhhhhh...', '...hhhhhhhhhh...',
        '....hhhhhhhh....', '....hhhhhhhh....', '....wwwwwwww....', '..xxxxxxxxxxxx..',
        '.xxxxxxxxxxxxxx.', 'xxxxxxxxxxxxxxxx', 'xxxxxxxxxxxxxxxx', 'xxxxxxxxxxxxxxxx'
      ],
      face: ['3,4kkkkkkkkkk', '4,5hhhhhhhh', '6,6k', '9,6k', '6,8kkkk', '6,11wwww', '7,11rr', '7,12rr', '7,13rr', '7,14rr']
    },
    reindeer: {
      back: [
        '.i.i........i.i.', '.iii.i....i.iii.', '...iii....iii...', '....iaaaaaai....',
        '...aaaaaaaaaa...', '.aaaaaaaaaaaaaa.', '..aaaaaaaaaaaa..', '...aaaaaaaaaa...',
        '...aaaaaaaaaa...', '....aaaaaaaa....', '....aaaaaaaa....', '..aarrrrrrrraa..',
        '.aaarrrrrrrraaa.', 'aaarrrrrrrrrraaa', 'aaarrrrrrrrrraaa', 'aaarrrrrrrrrraaa'
      ],
      face: ['5,5hhhhhh', '5,6hhhhhh', '5,7hhhhhh', '5,8hhhhhh', '6,9hhhh', '6,6k', '9,6k', '7,7rr', '6,9kkkk', '8,11a', '8,12a', '8,13a', '8,14a']
    },
    bag: {
      back: [
        '................', '...i.ii.ii.ii...', '...iiiiiiiiij...', '...iiiiiiiiij...',
        '...jjjjjjjjjj...', '...iiiiiiiiij...', '...iiiiiiiiij...', '...iiiiiiiiij...',
        '...iiiiiiiiij...', '...iiiiiiiiij...', '...iiiiiiiiij...', '...iiiiiiiiij...',
        '...iiiiiiiiij...', '...iiiiiiiiij...', '...iiiiiiiiij...', '...iiiiiiiiij...'
      ],
      face: ['5,6kk', '8,6kk', '5,7kk', '8,7kk', '4,9k', '10,9k', '5,10kkkkk']
    }
  };

  /** Rows of palette letters to a data URL. A string of SVG: a canvas per icon cost phones half a second. */
  function pixelUrl(rows) {
    var runs = {};
    rows.forEach(function (row, y) {
      var x = 0;
      while (x < 16) {
        var from = x;
        var color = PALETTE[row.charAt(x)];
        while (x < 16 && row.charAt(x) === row.charAt(from)) x++;
        if (color) runs[color] = (runs[color] || '') + 'M' + from + ' ' + y + 'h' + (x - from) + 'v1H' + from + 'z';
      }
    });
    return 'data:image/svg+xml,' + encodeURIComponent(
      '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" shape-rendering="crispEdges">' +
      Object.keys(runs).map(function (color) {
        return '<path fill="' + color + '" d="' + runs[color] + '"/>';
      }).join('') + '</svg>'
    );
  }

  /** Apply 'x,yPIXELS' patches to a character's back to get their face. */
  function facingYou(character) {
    var rows = character.back.slice();
    character.face.forEach(function (patch) {
      var m = /^(\d+),(\d+)([a-z]+)$/.exec(patch);
      var x = Number(m[1]);
      var y = Number(m[2]);
      rows[y] = rows[y].slice(0, x) + m[3] + rows[y].slice(x + m[3].length);
    });
    return rows;
  }

  var iconCache = {};

  function iconUrl(name) {
    if (iconCache[name]) return iconCache[name];
    if (!ICONS[name]) return '';
    iconCache[name] = pixelUrl(ICONS[name]);
    return iconCache[name];
  }

  function iconImg(name, large) {
    var url = iconUrl(name);
    if (!url) return null;
    var img = document.createElement('img');
    img.src = url;
    img.alt = '';
    img.width = large ? 32 : 16;
    img.height = large ? 32 : 16;
    img.className = 'px-icon' + (large ? ' px-icon--lg' : '');
    img.setAttribute('aria-hidden', 'true');
    return img;
  }

  /** Swap emoji placeholders for pixel icons; put one in each window's title bar. */
  function hydrateIcons(ctx) {
    $$('[data-icon]', ctx).forEach(function (el) {
      if (el.dataset.iconDone) return;
      var isWindow = el.classList.contains('window') || el.classList.contains('float-window');
      var img = iconImg(el.getAttribute('data-icon'), el.classList.contains('nav-icon'));
      if (!img) return;
      el.dataset.iconDone = '1';
      if (isWindow) {
        var bar = $('.title-bar', el);
        if (bar) bar.insertBefore(img, bar.firstChild);
      } else {
        el.textContent = '';
        el.appendChild(img);
      }
    });
  }

  /* ---------- message boxes ---------- */

  function activate(win) {
    $$('.is-active').forEach(function (el) {
      if (el !== win) el.classList.remove('is-active');
    });
    if (win) win.classList.add('is-active');
  }

  /**
   * Win95 message box.
   * opts: { title, html, icon: 'info'|'warn'|'error'|<icon name>, buttons: [{ label, primary, action }] }
   */
  function msgbox(opts) {
    var previousFocus = document.activeElement;
    var previousActive = $('.is-active');
    var buttons = opts.buttons || [{ label: 'OK', primary: true }];
    var overlay = document.createElement('div');
    overlay.className = 'msgbox-overlay';
    overlay.innerHTML =
      '<div class="msgbox" role="alertdialog" aria-modal="true" aria-labelledby="msgbox-title">' +
      '<div class="title-bar"><span id="msgbox-title">' + esc(opts.title || SITE.brand) + '</span>' +
      '<div class="title-bar-controls"><button type="button" class="win-close" data-dismiss aria-label="Close">Close</button></div></div>' +
      '<div class="msgbox-body"><div class="msgbox-text">' + (opts.html || '') + '</div></div>' +
      '<div class="msgbox-buttons"></div></div>';

    var box = $('.msgbox', overlay);
    var icon = iconImg(opts.icon || 'info', true);
    if (icon) $('.msgbox-body', overlay).insertBefore(icon, $('.msgbox-text', overlay));

    function close() {
      document.removeEventListener('keydown', onKey, true);
      overlay.remove();
      activate(previousActive);
      if (previousFocus && previousFocus.focus) previousFocus.focus();
    }

    function onKey(e) {
      if (e.key === 'Escape') {
        e.stopPropagation();
        close();
        return;
      }
      if (e.key !== 'Tab') return;
      var focusable = $$('button', box);
      var first = focusable[0];
      var last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }

    var primaryBtn = null;
    buttons.forEach(function (def) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn' + (def.primary ? ' btn-primary' : '');
      btn.textContent = def.label;
      btn.addEventListener('click', function () {
        close();
        if (def.action) def.action();
      });
      $('.msgbox-buttons', overlay).appendChild(btn);
      if (def.primary || !primaryBtn) primaryBtn = btn;
    });

    $('[data-dismiss]', overlay).addEventListener('click', close);
    document.addEventListener('keydown', onKey, true);
    document.body.appendChild(overlay);
    activate(box);
    if (primaryBtn) primaryBtn.focus();
    if (opts.icon === 'error' || opts.icon === 'warn') beep(220, 0.18);
    return { close: close };
  }

  function aboutDialog() {
    msgbox({
      title: 'About ' + SITE.brand,
      icon: 'mic',
      html:
        '<p><strong>' + esc(SITE.name) + ' Comedy 91</strong><br>Build ' + setCount + '</p>' +
        '<p>“' + esc(SITE.tagline) + '”</p>' +
        '<p>Sets in memory: ' + setCount + '<br>Clips on disk: ' + SITE.clips.length +
        '<br>This product is licensed to:<br>the front row.</p>'
    });
  }

  /* ---------- boot + shutdown ---------- */

  // Splash backdrop: a teal brush swipe with a purple scribble over it, paper-cup style.
  var JAZZ_SVG =
    '<svg class="boot-jazz" viewBox="0 0 800 500" preserveAspectRatio="{fit}" aria-hidden="true">' +
    '<defs><filter id="jazz-brush" x="-5%" y="-20%" width="110%" height="140%">' +
    '<feTurbulence type="fractalNoise" baseFrequency="0.012 0.09" numOctaves="2" seed="7"/>' +
    '<feDisplacementMap in="SourceGraphic" scale="16"/></filter></defs>' +
    '<g fill="none" stroke-linecap="round" stroke-linejoin="round" filter="url(#jazz-brush)">' +
    '<path class="jazz-teal" stroke-width="78" d="M-60 395 C 110 300, 250 470, 410 380 S 690 300, 870 372"/>' +
    '<path class="jazz-teal" stroke-width="7" opacity="0.75" d="M-40 338 C 120 250, 250 415, 410 326 S 690 248, 860 318"/>' +
    '<path class="jazz-teal" stroke-width="4" opacity="0.6" d="M-20 452 C 130 362, 260 525, 420 438 S 700 360, 860 428"/>' +
    '<path class="jazz-purple" stroke-width="13" d="M70 420 L205 318 L178 398 L330 300 L300 384 L462 290 L432 372 L600 276 L572 356 L748 262"/>' +
    '<path class="jazz-purple" stroke-width="5" opacity="0.8" d="M112 440 L232 352 L214 414 L352 330 L330 398 L486 318"/>' +
    '</g></svg>';

  // Matches the typing speed in style.css: nine lines, then a beat.
  var BIOS_MS = 1100;
  var SPLASH_MS = 1300;

  /**
   * The boot screen is in index.html and types itself with CSS, so it is up before this script
   * arrives. This adds the splash, the skip key and the curtain.
   */
  function boot() {
    var screen = $('#boot-screen');
    if (!screen) return;
    if (!root.classList.contains('booting')) {
      screen.remove();
      return;
    }
    writeStore(sessionStorage, BOOT_KEY, '1');

    var paint = window.performance && performance.getEntriesByType && performance.getEntriesByType('paint')[0];
    var shownFor = paint ? performance.now() - paint.startTime : 0;
    var timers = [];
    var done = false;

    function finish() {
      if (done) return;
      done = true;
      timers.forEach(clearTimeout);
      document.removeEventListener('keydown', finish, true);
      screen.classList.add('is-leaving');
      // Past the failsafe in style.css the page is already showing: don't close the curtain on it.
      if (shownFor < 3000) openCurtain();
      setTimeout(function () {
        root.classList.remove('booting');
        screen.remove();
      }, 260);
    }

    function splash() {
      if (done) return;
      var el = document.createElement('div');
      el.className = 'boot-splash';
      el.innerHTML =
        JAZZ_SVG.replace('{fit}', window.innerWidth / window.innerHeight < 1.6 ? 'xMidYMax meet' : 'xMidYMid slice') +
        '<div class="boot-splash-name">' + esc(SITE.name) + ' <b>Comedy</b>91</div>' +
        '<div class="boot-splash-sub">' + esc(SITE.tagline) + '</div>' +
        '<div class="boot-splash-bar"></div>';
      var icon = iconImg('mic', true);
      if (icon) el.insertBefore(icon, el.firstChild.nextSibling);
      screen.appendChild(el);
      timers.push(setTimeout(finish, SPLASH_MS));
    }

    // Slow connection: they have waited long enough, so get on with the show.
    if (shownFor > BIOS_MS + 600) {
      finish();
      return;
    }
    screen.classList.add('is-live');
    timers.push(setTimeout(splash, Math.max(0, BIOS_MS - shownFor)));
    screen.addEventListener('click', finish);
    document.addEventListener('keydown', finish, true);
  }

  function reboot() {
    try {
      sessionStorage.removeItem(BOOT_KEY);
    } catch (e) {}
    window.location.href = './';
  }

  function safeScreen() {
    var el = document.createElement('div');
    el.className = 'safe-screen';
    el.setAttribute('role', 'button');
    el.tabIndex = 0;
    el.innerHTML =
      '<span>It’s now safe to turn off<br>your comedian.</span>' +
      '<small>Click anywhere to turn him back on.</small>';
    function wake() {
      document.removeEventListener('keydown', wake, true);
      el.remove();
      reboot();
    }
    el.addEventListener('click', wake);
    document.addEventListener('keydown', wake, true);
    document.body.appendChild(el);
    el.focus();
  }

  function shutdownDialog() {
    msgbox({
      title: 'Shut Down ' + SITE.brand,
      icon: 'computer',
      html: '<p>Are you sure you want to stop the show?</p><p>Unsaved punchlines will be lost.</p>',
      buttons: [
        { label: 'Shut down', primary: true, action: safeScreen },
        { label: 'Restart', action: reboot },
        { label: 'Cancel' }
      ]
    });
  }

  /* ---------- display settings ---------- */

  function loadDisplay() {
    try {
      return JSON.parse(readStore(localStorage, DISPLAY_KEY)) || {};
    } catch (e) {
      return {};
    }
  }

  function applyDisplay(settings) {
    document.body.setAttribute('data-wallpaper', settings.wallpaper || 'teal');
    document.body.classList.toggle('crt', !!settings.crt);
  }

  function wireDisplayProperties() {
    var panel = $('#widget-display');
    if (!panel) return;
    var settings = loadDisplay();
    var preview = $('.display-preview-screen', panel);

    function sync() {
      applyDisplay(settings);
      if (preview) preview.setAttribute('data-wallpaper', settings.wallpaper || 'teal');
      writeStore(localStorage, DISPLAY_KEY, JSON.stringify(settings));
    }

    $$('input[name="wallpaper"]', panel).forEach(function (input) {
      input.checked = input.value === (settings.wallpaper || 'teal');
      input.addEventListener('change', function () {
        settings.wallpaper = input.value;
        sync();
      });
    });
    var crt = $('#display-crt', panel);
    if (crt) {
      crt.checked = !!settings.crt;
      crt.addEventListener('change', function () {
        settings.crt = crt.checked;
        sync();
      });
    }
    if (preview) preview.setAttribute('data-wallpaper', settings.wallpaper || 'teal');
  }

  /* ---------- shared page pieces ---------- */

  function bindData() {
    $$('[data-bind]').forEach(function (el) {
      var key = el.getAttribute('data-bind');
      if (key === 'sets') el.textContent = String(setCount);
      else if (key === 'sets-padded') el.textContent = padCount(setCount);
      else if (key === 'bios') el.textContent = (setCount / 100).toFixed(2);
      else if (key === 'produced') el.textContent = String(producedCount);
      else if (key === 'most-comics') el.textContent = String(mostComics);
      else if (key === 'tagline') el.textContent = SITE.tagline;
      else if (key === 'clips') el.textContent = String(SITE.clips.length);
      else if (key === 'vr-sets') {
        el.textContent = String(SITE.clips.filter(function (clip) { return clip.room === 'vr'; }).length);
      } else if (key === 'episodes' && SITE.podcast) el.textContent = String(SITE.podcast.episodes.length);
    });
  }

  function padCount(n) {
    var str = String(n);
    while (str.length < 6) str = '0' + str;
    return str;
  }

  var MARQUEE_PX = 10.9; // average width of a banner letter

  function buildMarquee() {
    var track = $('.marquee-text');
    if (!track) return;
    var items = track.hasAttribute('data-marquee-site') && SITE.marquee
      ? SITE.marquee
      : track.textContent.split('⚡');
    items = items
      .map(function (item) {
        return item.replace('{sets}', setCount).replace('{produced}', producedCount).trim();
      })
      .filter(Boolean);
    if (!items.length) return;
    var run = items
      .map(function (item) {
        return '<span>' + esc(item) + '</span><span class="marquee-sep">⚡\uFE0E</span>';
      })
      .join('');
    // Enough copies to overflow any viewport, in two identical halves so -50% loops cleanly.
    var half = run + run + run;
    track.innerHTML = half + half;
    track.classList.add('is-looped');
    // By letter count, about 55px a second. Measuring the width instead made phones lay out the page early.
    var letters = items.join('').length + items.length * 3;
    track.style.animationDuration = Math.max(20, Math.round((letters * 3 * MARQUEE_PX) / 55)) + 's';
  }

  function embedUrl(id, autoplay) {
    return 'https://www.youtube.com/embed/' + id + '?rel=0' + (autoplay ? '&autoplay=1' : '');
  }

  function playVideo(frame, video) {
    frame.innerHTML = '';
    var iframe = document.createElement('iframe');
    iframe.src = embedUrl(video.id, true);
    iframe.title = video.title;
    iframe.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    iframe.allowFullscreen = true;
    frame.appendChild(iframe);
  }

  /** Poster + play button; the YouTube iframe only loads when asked for. */
  function mountVideo(frame, video, autoplay) {
    if (!frame || !video) return;
    if (autoplay) {
      playVideo(frame, video);
      return;
    }
    frame.innerHTML = '';
    var poster = document.createElement('button');
    poster.type = 'button';
    poster.className = 'video-poster';
    poster.setAttribute('aria-label', 'Play: ' + video.title);
    poster.innerHTML =
      '<img src="https://i.ytimg.com/vi/' + encodeURIComponent(video.id) + '/hqdefault.jpg" alt="" width="480" height="360" loading="lazy" decoding="async">' +
      '<span class="video-poster-play">Play</span>';
    poster.addEventListener('click', function () {
      playVideo(frame, video);
    });
    frame.appendChild(poster);
  }

  function clipMeta(clip) {
    var parts = [clipLabel(clip)];
    if (clipVenue(clip)) parts.push(clipVenue(clip));
    return parts.join(' · ');
  }

  /** Fill a [data-player] block: slots are title / frame / meta / length / notes. */
  function fillPlayer(player, clip, opts) {
    opts = opts || {};
    function slot(name) {
      return $('[data-slot="' + name + '"]', player);
    }
    var title = slot('title');
    if (title) title.textContent = (opts.prefix || '') + clipHeading(clip);
    var meta = slot('meta');
    if (meta) meta.textContent = clipMeta(clip);
    var length = slot('length');
    if (length) {
      length.textContent = clip.length ? 'Length ' + clip.length : '';
      length.hidden = !clip.length;
    }
    var notes = slot('notes');
    if (notes) {
      notes.textContent = clip.notes || '';
      notes.hidden = !clip.notes;
    }
    var link = slot('youtube');
    if (link) link.href = 'https://www.youtube.com/watch?v=' + clip.id;
    mountVideo(slot('frame'), { id: clip.id, title: clipHeading(clip) }, opts.autoplay);
  }

  /* ---------- home ---------- */

  function renderHomePlayers() {
    var latest = $('[data-player="latest"]');
    if (latest && latestClip()) fillPlayer(latest, latestClip(), { prefix: 'Latest: ' });
    var featured = $('[data-player="featured"]');
    var featuredClip = findClipById(SITE.featured);
    if (featured && featuredClip) fillPlayer(featured, featuredClip, { prefix: 'Featured: ' });
    var vr = $('[data-player="vr"]');
    var vrClip = findClipById(SITE.featuredVr);
    if (vr && vrClip) fillPlayer(vr, vrClip);
    renderVrList(vr, vrClip);
  }

  /** Every VR-numbered video, playable in the VR window. */
  function renderVrList(player, current) {
    var list = $('#vr-list');
    if (!list || !player) return;
    var sets = SITE.clips.filter(function (clip) {
      return clip.room === 'vr';
    });
    if (!sets.length) return;
    list.innerHTML = '';
    sets.forEach(function (clip) {
      var li = document.createElement('li');
      li.setAttribute('role', 'presentation');
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'shorts-row';
      btn.setAttribute('role', 'option');
      btn.title = clipHeading(clip);
      btn.innerHTML =
        '<span class="col-set">' + esc(clip.set) + '</span><span class="col-name">' + esc(clip.title) + '</span>';
      function mark(on) {
        btn.classList.toggle('is-selected', on);
        btn.setAttribute('aria-selected', on ? 'true' : 'false');
      }
      mark(clip === current);
      btn.addEventListener('click', function () {
        $$('.shorts-row', list).forEach(function (row) {
          row.classList.remove('is-selected');
          row.setAttribute('aria-selected', 'false');
        });
        mark(true);
        fillPlayer(player, clip, { autoplay: true });
      });
      li.appendChild(btn);
      list.appendChild(li);
    });
    wireListKeys(list);
  }

  function renderPodcast() {
    var list = $('#podcast-list');
    var pod = SITE.podcast;
    if (!list || !pod || !pod.episodes.length) return;
    list.innerHTML = pod.episodes
      .slice(0, 6)
      .map(function (ep) {
        return (
          '<li><a class="pod-row" href="https://www.youtube.com/watch?v=' + esc(ep.id) + '">' +
          '<span class="col-name">' + esc(ep.title) + '</span>' +
          '<span class="col-len">' + esc(ep.length || '') + '</span></a></li>'
        );
      })
      .join('');
    $$('.pod-row', list).forEach(function (row) {
      var icon = iconImg('speaker');
      if (icon) row.insertBefore(icon, row.firstChild);
    });
    var status = $('#podcast-status');
    if (status) status.textContent = pod.episodes.length + ' episode(s) on tape';
  }

  /** "For bookers" lines only appear once site-data.js has something to say. */
  function renderBookingFacts() {
    $$('[data-booking-fact]').forEach(function (row) {
      var value = (SITE.booking || {})[row.getAttribute('data-booking-fact')];
      var slot = $('span', row);
      if (!value || !slot) return;
      slot.textContent = value;
      row.hidden = false;
    });
  }

  function renderShorts() {
    var list = $('#shorts-list');
    var frame = $('#short-frame');
    var title = $('#short-title');
    if (!list || !frame || !SITE.shorts.length) return;
    list.innerHTML = '';
    var selected = null;

    function select(short, btn, autoplay) {
      if (title) title.textContent = short.title;
      mountVideo(frame, short, autoplay);
      if (selected) {
        selected.classList.remove('is-selected');
        selected.setAttribute('aria-selected', 'false');
      }
      btn.classList.add('is-selected');
      btn.setAttribute('aria-selected', 'true');
      selected = btn;
    }

    SITE.shorts.forEach(function (short, i) {
      var li = document.createElement('li');
      li.setAttribute('role', 'presentation');
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'shorts-row';
      btn.setAttribute('role', 'option');
      btn.setAttribute('aria-selected', 'false');
      btn.innerHTML = '<span class="col-name">' + esc(short.title) + '</span>';
      var icon = iconImg('phone');
      if (icon) btn.insertBefore(icon, btn.firstChild);
      btn.addEventListener('click', function () {
        select(short, btn, true);
      });
      li.appendChild(btn);
      list.appendChild(li);
      if (i === 0) select(short, btn, false);
    });
    wireListKeys(list);
    var status = $('#shorts-status');
    if (status) status.textContent = SITE.shorts.length + ' object(s)';
  }

  /** Up/Down/Home/End move through a listbox of buttons. */
  function wireListKeys(list) {
    list.addEventListener('keydown', function (e) {
      var rows = $$('[role="option"]', list);
      var at = rows.indexOf(document.activeElement);
      if (at === -1) return;
      var next = at;
      if (e.key === 'ArrowDown') next = Math.min(rows.length - 1, at + 1);
      else if (e.key === 'ArrowUp') next = Math.max(0, at - 1);
      else if (e.key === 'Home') next = 0;
      else if (e.key === 'End') next = rows.length - 1;
      else return;
      e.preventDefault();
      rows[next].focus();
    });
  }

  function animateCounters() {
    var counters = $$('[data-count-up]');
    var bars = $$('.resource-fill');
    if (!counters.length && !bars.length) return;

    function run(el) {
      if (el.classList.contains('resource-fill')) {
        el.classList.add('is-loaded');
        return;
      }
      if (reducedMotion()) return;
      var from = Math.max(0, setCount - 45);
      var start = null;
      function frame(now) {
        if (start === null) start = now;
        var t = Math.min(1, (now - start) / 1400);
        el.textContent = padCount(Math.round(from + (setCount - from) * t * (2 - t)));
        if (t < 1) requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
    }

    if (!('IntersectionObserver' in window)) {
      counters.concat(bars).forEach(run);
      return;
    }
    var seen = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          seen.unobserve(entry.target);
          run(entry.target);
        });
      },
      { threshold: 0.4 }
    );
    counters.concat(bars).forEach(function (el) {
      seen.observe(el);
    });
  }

  /* ---------- shows ---------- */

  var MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  var DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  /** Today's calendar date where the shows happen, as a UTC-midnight Date. */
  function todayInShowTz() {
    var ymd;
    try {
      ymd = new Intl.DateTimeFormat('en-CA', {
        timeZone: SITE.timezone,
        year: 'numeric',
        month: '2-digit',
        day: '2-digit'
      }).format(new Date());
    } catch (e) {
      ymd = '';
    }
    return parseDate(ymd) || parseDate(new Date().toISOString().slice(0, 10));
  }

  function parseDate(ymd) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(ymd || '');
    return m ? new Date(Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3]))) : null;
  }

  function upcomingShows() {
    var today = todayInShowTz();
    var out = [];
    (SITE.shows || []).forEach(function (show) {
      var when;
      var skipped = null;
      if (show.date) {
        when = parseDate(show.date);
      } else if (typeof show.weekday === 'number') {
        var ahead = (show.weekday - today.getUTCDay() + 7) % 7;
        when = new Date(today.getTime() + ahead * 86400000);
        while ((show.skip || []).indexOf(when.toISOString().slice(0, 10)) !== -1) {
          skipped = skipped || when;
          when = new Date(when.getTime() + 7 * 86400000);
        }
      }
      if (!when || when < today) return;
      out.push({ show: show, when: when, skipped: skipped, isToday: when.getTime() === today.getTime() });
    });
    return out.sort(function (a, b) {
      return a.when - b.when;
    });
  }

  function showDateText(entry) {
    return dateText(entry.when);
  }

  function dateText(d) {
    return DAYS[d.getUTCDay()] + ' ' + MONTHS[d.getUTCMonth()] + ' ' + d.getUTCDate();
  }

  function renderShows() {
    var upcoming = upcomingShows();

    var ticker = $('#next-show');
    if (ticker) ticker.hidden = !upcoming.length;
    if (ticker && upcoming.length) {
      var next = upcoming[0];
      ticker.textContent =
        (next.isToday ? 'Tonight' : 'Next show: ' + showDateText(next)) +
        (next.show.time ? ', ' + next.show.time : '') +
        ' — ' + next.show.title + (next.show.city ? ', ' + next.show.city.replace(/,.*$/, '') : '');
    }

    var list = $('#show-list');
    if (!list) return;
    if (!upcoming.length) {
      list.innerHTML =
        '<li class="show-row"><div class="show-body"><strong>No dates on the books right now.</strong>' +
        '<p>New rooms get announced on <a href="' + esc(SITE.socials.instagram) + '">Instagram</a> first.</p></div></li>';
      return;
    }
    list.innerHTML = upcoming
      .map(function (entry) {
        var show = entry.show;
        var d = entry.when;
        var where = [show.venue, show.city, show.time].filter(Boolean).map(esc).join(' · ');
        var badge = entry.isToday ? 'TONIGHT' : show.date ? '' : 'WEEKLY';
        return (
          '<li class="show-row">' +
          '<div class="show-date" aria-hidden="true"><span class="show-date-month">' + MONTHS[d.getUTCMonth()] +
          '</span><span class="show-date-day">' + d.getUTCDate() + '</span><span class="show-date-dow">' +
          DAYS[d.getUTCDay()] + '</span></div>' +
          '<div class="show-body"><strong>' + esc(show.title) +
          (badge ? '<span class="show-badge">' + badge + '</span>' : '') + '</strong>' +
          '<p><span class="sr-only">' + showDateText(entry) + ' — </span>' + where + '</p>' +
          (entry.skipped ? '<p><strong class="show-off">No show ' + dateText(entry.skipped) + '.</strong></p>' : '') +
          (show.note ? '<p class="muted">' + esc(show.note) + '</p>' : '') +
          (show.tickets || show.link || show.map
            ? '<p class="transport">' +
              (show.tickets ? '<a class="btn btn-primary" href="' + esc(show.tickets) + '">Tickets</a>' : '') +
              (show.link
                ? '<a class="btn" href="' + esc(show.link) + '" target="_blank" rel="noopener">' +
                  esc(show.linkLabel || 'Show info') + '</a>'
                : '') +
              (show.map
                ? '<a class="btn" href="' + esc(show.map) + '" target="_blank" rel="noopener">Map</a>'
                : '') +
              '</p>'
            : '') +
          '</div></li>'
        );
      })
      .join('');

    var status = $('#show-status');
    if (status) status.textContent = upcoming.length + ' date(s) on the calendar';

    if (list) addJsonLd({ '@context': 'https://schema.org', '@graph': upcoming.map(eventData) });
  }

  /** '8:00 PM' on the show's date, with the show's own UTC offset. */
  function startsAt(entry) {
    var ymd = entry.when.toISOString().slice(0, 10);
    var m = /^(\d+)(?::(\d+))?\s*(AM|PM)$/i.exec(entry.show.time || '');
    if (!m) return ymd;
    var hour = (Number(m[1]) % 12) + (/pm/i.test(m[3]) ? 12 : 0);
    var offset = '';
    try {
      offset = new Intl.DateTimeFormat('en-US', { timeZone: SITE.timezone, timeZoneName: 'longOffset' })
        .formatToParts(entry.when)
        .filter(function (part) { return part.type === 'timeZoneName'; })[0]
        .value.replace('GMT', '');
    } catch (e) {}
    return ymd + 'T' + (hour < 10 ? '0' : '') + hour + ':' + (m[2] || '00') + ':00' + offset;
  }

  /** The format search engines list events from. */
  function eventData(entry) {
    var show = entry.show;
    var venue = (show.venue || '').split(/,\s*/);
    var city = (show.city || '').split(/,\s*/);
    var url = show.tickets || show.link || 'https://ryanmorris.ca/shows.html';
    var event = {
      '@type': 'ComedyEvent',
      name: show.title,
      startDate: startsAt(entry),
      eventStatus: 'https://schema.org/EventScheduled',
      eventAttendanceMode: 'https://schema.org/OfflineEventAttendanceMode',
      description: show.note,
      location: {
        '@type': 'Place',
        name: venue[0],
        address: {
          '@type': 'PostalAddress',
          streetAddress: venue.slice(1).join(', ') || undefined,
          addressLocality: city[0],
          addressRegion: city[1],
          addressCountry: 'CA'
        }
      },
      url: url
    };
    if (show.organizer) event.organizer = { '@type': 'Organization', name: show.organizer, url: show.link };
    if (show.free) {
      event.isAccessibleForFree = true;
      event.offers = { '@type': 'Offer', price: 0, priceCurrency: 'CAD', availability: 'https://schema.org/InStock', url: url };
    }
    // Only a dated gig promises that Ryan is on. At the weekly show it depends on the lineup.
    if (show.date) event.performer = { '@type': 'Person', '@id': 'https://ryanmorris.ca/#person', name: SITE.name };
    return event;
  }

  function addJsonLd(data) {
    var script = document.createElement('script');
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(data);
    document.head.appendChild(script);
  }

  /* ---------- producer page ---------- */

  function renderProduced() {
    var list = $('#produced-list');
    var shows = SITE.produced || [];
    if (!list || !shows.length) return;
    list.innerHTML = shows
      .map(function (show) {
        var d = parseDate(show.date);
        var facts = [
          d && MONTHS[d.getUTCMonth()] + ' ' + d.getUTCDate() + ', ' + d.getUTCFullYear(),
          show.comics && show.comics + ' comics',
          show.host && 'Host: ' + show.host
        ].filter(Boolean).map(esc).join(' · ');
        return (
          '<li class="prod-card">' +
          (show.poster
            ? '<a class="prod-poster" href="' + esc(show.poster) + '" target="_blank" rel="noopener">' +
              '<img src="' + esc(show.poster) + '" alt="Poster for Morris Secret Show #' + esc(show.number) + '" width="480" height="640" loading="lazy"></a>'
            : '') +
          '<div class="prod-body"><strong>#' + esc(show.number) + ' ' + esc(show.title) + '</strong>' +
          '<p class="prod-facts">' + facts + '</p>' +
          (show.blurb ? '<p>' + esc(show.blurb) + '</p>' : '') +
          (show.recap ? '<p><a href="' + esc(show.recap) + '" target="_blank" rel="noopener">See the night</a></p>' : '') +
          '</div></li>'
        );
      })
      .join('');
    var status = $('#produced-status');
    if (status) status.textContent = shows.length + ' of ' + producedCount + ' show(s) on file';
  }

  /* ---------- clip library ---------- */

  function renderClipLibrary() {
    var list = $('#clip-list');
    var player = $('[data-player="library"]');
    if (!list || !player) return;

    var state = { query: '', tag: '', room: '', sort: '', dir: 1, current: null };
    var params = new URLSearchParams(window.location.search);
    var roomSelect = $('#clip-room');
    var search = $('#clip-search');
    var tagBar = $('#clip-tags');
    var head = $('#clip-head');
    var status = $('#clip-status');
    var statusNow = $('#clip-status-now');
    var visible = [];

    $$('[data-js-only]').forEach(function (el) {
      el.hidden = false;
    });

    function matches(clip) {
      if (state.tag && (clip.tags || []).indexOf(state.tag) === -1) return false;
      if (state.room && clip.room !== state.room) return false;
      if (!state.query) return true;
      var hay = [clip.title, clipLabel(clip), clipVenue(clip), clip.notes].join(' ').toLowerCase();
      return state.query.split(/\s+/).every(function (word) {
        return hay.indexOf(word) !== -1;
      });
    }

    function sorted(clips) {
      if (!state.sort) return clips;
      var key = {
        name: function (c) { return c.title.toLowerCase(); },
        set: function (c) { return isNumberedSet(c) ? c.set : -1; },
        len: lengthSeconds
      }[state.sort];
      return clips.slice().sort(function (a, b) {
        var ka = key(a);
        var kb = key(b);
        return (ka < kb ? -1 : ka > kb ? 1 : 0) * state.dir;
      });
    }

    function select(clip, opts) {
      opts = opts || {};
      state.current = clip;
      fillPlayer(player, clip, { autoplay: opts.autoplay });
      $$('.clip-row', list).forEach(function (row) {
        var on = row.getAttribute('data-id') === clip.id;
        row.classList.toggle('is-selected', on);
        row.setAttribute('aria-selected', on ? 'true' : 'false');
      });
      if (statusNow) statusNow.textContent = clipLabel(clip) + (clip.length ? ' · ' + clip.length : '');
      if (opts.updateUrl && window.history.replaceState) {
        window.history.replaceState(null, '', '?v=' + encodeURIComponent(clip.id));
      }
      updateStepButtons();
    }

    function updateStepButtons() {
      var at = visible.indexOf(state.current);
      var prev = $('#clip-prev');
      var next = $('#clip-next');
      if (prev) prev.disabled = at <= 0;
      if (next) next.disabled = at === -1 || at >= visible.length - 1;
    }

    function step(delta) {
      var at = visible.indexOf(state.current);
      var target = visible[at + delta];
      if (target) select(target, { autoplay: true, updateUrl: true });
    }

    function render() {
      visible = sorted(SITE.clips.filter(matches));
      list.innerHTML = '';
      if (!visible.length) {
        list.innerHTML = '<li class="clip-empty">No sets match. Even the search bombed.</li>';
      }
      visible.forEach(function (clip) {
        var li = document.createElement('li');
        li.setAttribute('role', 'presentation');
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'clip-row';
        btn.setAttribute('role', 'option');
        btn.setAttribute('data-id', clip.id);
        var on = clip === state.current;
        btn.classList.toggle('is-selected', on);
        btn.setAttribute('aria-selected', on ? 'true' : 'false');
        btn.innerHTML =
          '<span class="col-name">' + esc(clip.title) + '</span>' +
          '<span class="col-set">' + esc(isNumberedSet(clip) ? '#' + clip.set : clip.set) + '</span>' +
          '<span class="col-len">' + esc(clip.length || '—') + '</span>';
        var icon = iconImg('film');
        if (icon) btn.insertBefore(icon, btn.firstChild);
        btn.title = clipHeading(clip);
        btn.addEventListener('click', function () {
          select(clip, { autoplay: true, updateUrl: true });
        });
        li.appendChild(btn);
        list.appendChild(li);
      });
      if (status) {
        var total = SITE.clips.length;
        status.textContent =
          visible.length === total
            ? total + ' object(s)'
            : visible.length + ' of ' + total + ' object(s)' +
              [state.tag && SITE.tags[state.tag], state.room && SITE.rooms[state.room]]
                .filter(Boolean)
                .map(function (name) { return ' — ' + name; })
                .join('');
      }
      if (head) {
        $$('button', head).forEach(function (btn) {
          var active = btn.getAttribute('data-sort') === state.sort;
          if (active) btn.setAttribute('aria-sort', state.dir === 1 ? 'ascending' : 'descending');
          else btn.removeAttribute('aria-sort');
        });
      }
      updateStepButtons();
    }

    // Deep links: clips.html?tag=clean, ?room=vr, ?v=<video id>, ?set=121
    if (SITE.tags[params.get('tag')]) state.tag = params.get('tag');
    if (SITE.rooms[params.get('room')]) state.room = params.get('room');

    if (roomSelect) {
      Object.keys(SITE.rooms).forEach(function (key) {
        var option = document.createElement('option');
        option.value = key;
        option.textContent = SITE.rooms[key];
        roomSelect.appendChild(option);
      });
      roomSelect.value = state.room;
      roomSelect.addEventListener('change', function () {
        state.room = roomSelect.value;
        render();
      });
    }

    if (tagBar) {
      var tagDefs = [['', 'All']].concat(
        Object.keys(SITE.tags).map(function (key) {
          return [key, SITE.tags[key]];
        })
      );
      tagDefs.forEach(function (def) {
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'btn';
        btn.textContent = def[1];
        btn.setAttribute('aria-pressed', def[0] === state.tag ? 'true' : 'false');
        btn.addEventListener('click', function () {
          state.tag = def[0];
          $$('button', tagBar).forEach(function (other) {
            other.setAttribute('aria-pressed', other === btn ? 'true' : 'false');
          });
          render();
        });
        tagBar.appendChild(btn);
      });
    }

    if (search) {
      search.addEventListener('input', function () {
        state.query = search.value.trim().toLowerCase();
        render();
      });
    }

    if (head) {
      head.addEventListener('click', function (e) {
        var btn = e.target.closest('button[data-sort]');
        if (!btn) return;
        var key = btn.getAttribute('data-sort');
        if (state.sort === key) state.dir = -state.dir;
        else {
          state.sort = key;
          state.dir = key === 'name' ? 1 : -1;
        }
        render();
      });
    }

    var prev = $('#clip-prev');
    var next = $('#clip-next');
    if (prev) prev.addEventListener('click', function () { step(-1); });
    if (next) next.addEventListener('click', function () { step(1); });
    wireListKeys(list);

    var wanted = params.get('v') || params.get('set');
    render();
    var first =
      (params.get('v') && findClipById(params.get('v'))) ||
      (params.get('set') && findClip(params.get('set'))) ||
      (state.tag || state.room ? visible[0] : latestClip());
    if (first) {
      select(first);
      var row = $('.clip-row.is-selected', list);
      if (row && wanted) list.scrollTop = row.offsetTop - list.offsetTop;
    }
  }

  /* ---------- booking + press ---------- */

  function wireBookingForms() {
    $$('form[data-booking]').forEach(function (form) {
      form.addEventListener('submit', function (e) {
        if (!window.fetch || !window.FormData) return; // plain POST still works
        e.preventDefault();
        var submit = $('button[type="submit"]', form);
        var label = submit.textContent;
        submit.disabled = true;
        submit.textContent = 'SENDING…';

        fetch(form.action, {
          method: 'POST',
          body: new FormData(form),
          headers: { Accept: 'application/json' }
        })
          .then(function (res) {
            if (!res.ok) throw new Error('HTTP ' + res.status);
            form.reset();
            msgbox({
              title: 'Mail',
              icon: 'mail',
              html: '<p><strong>Transmission sent.</strong></p><p>Ryan will get back to you — usually faster than he gets to a punchline.</p>'
            });
          })
          .catch(function () {
            msgbox({
              title: 'Mail',
              icon: 'error',
              html:
                '<p><strong>The message didn’t go through.</strong></p><p>Your text is still in the form. Try again, or DM ' +
                '<a href="' + esc(SITE.socials.instagram) + '">@ryanmorriscomedy</a> on Instagram.</p>'
            });
          })
          .then(function () {
            submit.disabled = false;
            submit.textContent = label;
          });
      });
    });
  }

  function wireCopyButtons() {
    $$('.bio-block').forEach(function (block) {
      var head = $('.bio-block-head', block);
      var text = $('p', block);
      if (!head || !text || !navigator.clipboard) return;
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn';
      btn.textContent = 'Copy';
      btn.addEventListener('click', function () {
        navigator.clipboard.writeText(text.textContent.trim()).then(function () {
          btn.textContent = 'Copied';
          setTimeout(function () {
            btn.textContent = 'Copy';
          }, 1500);
        });
      });
      head.appendChild(btn);
    });
  }

  /* ---------- the stage ---------- */

  var applauseTimer = null;
  var heckleCount = 0;

  /** Add a class for a while, restarting it if it is already on. */
  function flash(el, name, ms) {
    if (!el) return;
    el.classList.remove(name);
    void el.offsetWidth;
    el.classList.add(name);
    clearTimeout(el['_' + name]);
    el['_' + name] = setTimeout(function () { el.classList.remove(name); }, ms);
  }

  function buildStages() {
    $$('[data-stage]').forEach(function (stage) {
      ['beam', 'crowd'].forEach(function (name) {
        var layer = document.createElement('i');
        layer.className = name;
        layer.setAttribute('aria-hidden', 'true');
        if (name === 'beam') stage.insertBefore(layer, stage.firstChild);
        else stage.appendChild(layer);
      });
    });

    var row = $('#front-row');
    if (row && SITE.frontRow) {
      SITE.frontRow.forEach(function (guest) {
        var art = CAST[guest.art];
        var clip = findClipById(guest.clip);
        if (!art || !clip) return;
        var seat = document.createElement('a');
        seat.className = 'seat';
        seat.href = 'clips.html?v=' + encodeURIComponent(clip.id);
        seat.setAttribute('aria-label', guest.name + ' in the front row. Watch: ' + clip.title);
        seat.style.setProperty('--back', 'url(' + pixelUrl(art.back) + ')');
        seat.style.setProperty('--face', 'url(' + pixelUrl(facingYou(art)) + ')');
        seat.innerHTML =
          '<span class="seat-art"></span><span class="seat-name">' + esc(guest.name) + '</span>' +
          '<span class="seat-boo" aria-hidden="true">BOO!</span>';
        row.appendChild(seat);
      });
      wireSeatKeys(row);
    }
    if (!(SITE.heckles || []).length) $$('[data-heckle]').forEach(function (btn) { btn.hidden = true; });

    var wall = $('#wall-posters');
    if (wall) {
      wall.innerHTML = (SITE.produced || [])
        .filter(function (show) { return show.poster; })
        .slice(0, 3)
        .map(function (show) {
          return '<span><img src="' + esc(show.poster) + '" alt="" width="480" height="640" loading="lazy" decoding="async"></span>';
        })
        .join('');
    }
  }

  /** One Tab stop for the whole row; the arrow keys move along it. */
  function wireSeatKeys(row) {
    var seats = $$('.seat', row);
    function pick(seat) {
      seats.forEach(function (other) { other.tabIndex = other === seat ? 0 : -1; });
    }
    pick(seats[0]);
    row.addEventListener('focusin', function (e) {
      var seat = e.target.closest('.seat');
      if (seat) pick(seat);
    });
    row.addEventListener('keydown', function (e) {
      var shown = seats.filter(function (seat) { return seat.offsetWidth; });
      var at = shown.indexOf(document.activeElement);
      if (at === -1) return;
      var next = { ArrowRight: at + 1, ArrowLeft: at - 1, Home: 0, End: shown.length - 1 }[e.key];
      if (next === undefined) return;
      e.preventDefault();
      shown[(next + shown.length) % shown.length].focus();
    });
  }

  function randomSeat() {
    var seats = $$('.seat').filter(function (seat) { return seat.offsetWidth; });
    return seats[Math.floor(Math.random() * seats.length)];
  }

  /** Now and then somebody in the front row looks round to see who's behind them. */
  function wireFidgeting() {
    if (!$('.seat') || reducedMotion()) return;
    setInterval(function () {
      if (!document.hidden) flash(randomSeat(), 'is-looking', 1500);
    }, 6000);
  }

  function openCurtain() {
    if (!reducedMotion()) $$('[data-stage]').forEach(function (stage) { flash(stage, 'is-opening', 1600); });
  }

  function rimshot() {
    if (window.ComedyDesktop && window.ComedyDesktop.rimshot) window.ComedyDesktop.rimshot();
    $$('.stage .frame').forEach(function (frame) { flash(frame, 'is-swinging', 1000); });
    flash($('#tray-rimshot'), 'is-hit', 700);
    // The sign and the laugh wait for the cymbal.
    clearTimeout(applauseTimer);
    applauseTimer = setTimeout(function () {
      $$('.applause').forEach(function (sign) { sign.classList.add('is-lit'); });
      $$('[data-stage]').forEach(function (stage) { flash(stage, 'is-laughing', 1800); });
      applauseTimer = setTimeout(function () {
        $$('.applause').forEach(function (sign) { sign.classList.remove('is-lit'); });
      }, 1800);
    }, 360);
  }

  /** Works through SITE.heckles in order, then offers the heckler a show of their own. */
  function heckle() {
    var lines = SITE.heckles || [];
    if (!lines.length) return;
    var line = lines[heckleCount % lines.length];
    var isLast = heckleCount % lines.length === lines.length - 1;
    heckleCount++;
    flash(randomSeat(), 'is-heckling', 2200);
    msgbox({
      title: line.title,
      icon: line.icon || 'heckle',
      html: '<p>' + esc(line.text.replace('{next}', setCount + 1)) + '</p>',
      buttons: isLast
        ? [
            { label: 'Get my own show', action: function () { window.location.href = 'producer.html#window-booking'; } },
            { label: 'Sit back down', primary: true, action: rimshot }
          ]
        : [{ label: 'Heckle again', action: heckle }, { label: 'Sit down', primary: true }]
    });
  }

  function wireStage() {
    document.addEventListener('click', function (e) {
      if (!e.target.closest) return;
      if (e.target.closest('[data-rimshot]')) rimshot();
      else if (e.target.closest('[data-heckle]')) heckle();
    });

    if (reducedMotion() || !window.matchMedia('(hover: hover)').matches) return;
    $$('[data-stage]').forEach(function (stage) {
      stage.addEventListener('pointermove', function (e) {
        var box = stage.getBoundingClientRect();
        var x = e.clientX - box.left;
        var y = e.clientY - box.top;
        // What hangs on the wall throws its shadow away from the light.
        var hung = ($('.frame, .wall-posters', stage) || stage).getBoundingClientRect();
        var awayX = (hung.left + hung.width / 2 - e.clientX) / 24;
        var awayY = (hung.top + hung.height / 2 - e.clientY) / 24 + 5;
        stage.style.setProperty('--sx', Math.round(x) + 'px');
        stage.style.setProperty('--sy', Math.round(y) + 'px');
        stage.style.setProperty('--px', ((x / box.width) * 2 - 1).toFixed(3));
        stage.style.setProperty('--shx', Math.max(-14, Math.min(14, awayX)).toFixed(1) + 'px');
        stage.style.setProperty('--shy', Math.max(3, Math.min(14, awayY)).toFixed(1) + 'px');
      });
      stage.addEventListener('pointerleave', function () {
        ['--sx', '--sy', '--px', '--shx', '--shy'].forEach(function (name) { stage.style.removeProperty(name); });
      });
    });
  }

  /* ---------- window focus ---------- */

  function wireActiveWindow() {
    function onInteract(e) {
      var win = e.target.closest && e.target.closest('.window, .float-window, .msgbox');
      if (win) activate(win);
    }
    document.addEventListener('pointerdown', onInteract, true);
    document.addEventListener('focusin', onInteract, true);
    var hashTarget = window.location.hash && document.getElementById(window.location.hash.slice(1));
    activate(hashTarget && hashTarget.classList.contains('window') ? hashTarget : $('.window'));
    window.addEventListener('hashchange', function () {
      var el = document.getElementById(window.location.hash.slice(1));
      if (el && el.classList.contains('window')) activate(el);
    });
  }

  /* ---------- init ---------- */

  window.Win95 = {
    hydrateIcons: hydrateIcons,
    activate: activate,
    msgbox: msgbox,
    about: aboutDialog,
    heckle: heckle,
    shutdown: shutdownDialog,
    boot: reboot
  };

  // Runs before desktop.js measures and wires the windows.
  applyDisplay(loadDisplay());
  bindData();
  hydrateIcons(document);
  buildMarquee();
  renderHomePlayers();
  renderShorts();
  renderPodcast();
  renderBookingFacts();
  renderShows();
  renderProduced();
  renderClipLibrary();
  wireBookingForms();
  wireCopyButtons();
  wireActiveWindow();
  buildStages();
  wireStage();
  wireFidgeting();
  animateCounters();
  boot();

  // desktop.js has injected the Start menu and widgets by now.
  document.addEventListener('DOMContentLoaded', function () {
    hydrateIcons(document);
    wireDisplayProperties();
  });
})();
