/*
    INSERT HTML    INSERT HTML    INSERT HTML    INSERT HTML    INSERT HTML    INSERT HTML    INSERT HTML    INSERT HTML
*/
function insert_high_quality_html(){
  // Welcome to the STEAK zone
  document.body.insertAdjacentHTML("afterbegin",
'<a href="/" id="return_steak" class="steak_corner" draggable="false">\
Return to the \
  <img src="/resource/steak8.gif" alt="STEAK" class="steak_gif" draggable="false"/>\
  zone\
</a>');
  if (document.getElementById('welcome_steak')) {
    var return_steak = document.getElementById('return_steak');
    if (return_steak) {
      return_steak.setAttribute('hidden', '');
    }
  }

  // the footer
  var the_date_we_want = document.lastModified;
  if (typeof Date.prototype.toISOString === "function") {
    the_date_we_want = (new Date(document.lastModified)).toISOString()
  }
  document.body.insertAdjacentHTML("beforeend",
'<footer><hr/>\
<div style="text-align: center;">\
Bar Stool Committee &#169; 2017&ndash;'+(new Date().getFullYear())+'<br/>\
Site maintained by not.a.bucket.of.spam, @ me if something&#x27;s up\
<br/><br/>\
Last-Modified: <span id="Last-Modified">' + the_date_we_want + '</span>\
</div>\
</footer>');
  // some header things idk
  document.documentElement.removeAttribute("xmlns");
  document.documentElement.setAttribute("lang", "en");
  if (document.head&& document.head.querySelector&& !document.head.querySelector("meta[charset]"))
    document.head.insertAdjacentHTML('afterbegin','<meta charset="utf-8" />');
}

/*
    BURGER    BURGER    BURGER    BURGER    BURGER    BURGER    BURGER    BURGER    BURGER    BURGER    BURGER    BURGER
*/
function insert_burger_html() {
  // the part where we insert a picture of a hamburger
  document.body.insertAdjacentHTML('beforeend',
'<button popovertarget="burgmenu" id="burger">\
  <img alt="BURGER" src="/resource/retro_burger.png" draggable="false"/>\
</button>');
  var burgmenu = document.createElement('div');
  burgmenu.setAttribute('id', 'burgmenu');
	burgmenu.setAttribute('popover', '');
  var burgmenu_mp = document.createElement('meta');
  burgmenu_mp.setAttribute('class', 'meta_party');
  burgmenu_mp.setAttribute('id', 'burgmenu_mp');
  burgmenu.appendChild(burgmenu_mp);
  document.body.appendChild(burgmenu);
	SIGMA_addEventListener(burgmenu, "beforetoggle", move_party);
}
/**@param{ToggleEvent}ev */
function move_party(ev){
  var imp = document.getElementById("index_mp");
  var bmp = document.getElementById("burgmenu_mp");
  var burgmenu = document.getElementById("burgmenu");
  var party_zone = document.getElementById("party_zone");

    if (imp && bmp && party_zone && burgmenu)
  if (ev.newState === "open") {
    if (imp) {
      // take the party and hoist it up to the menu
      burgmenu.insertBefore(party_zone, bmp);
    }
  } else {
    if (imp && imp.parentNode) {
      // put the party back where it belongs
      imp.parentNode.insertBefore(party_zone, imp);
    }
  }
}

/*
    MORE STUFF    MORE STUFF    MORE STUFF    MORE STUFF    MORE STUFF    MORE STUFF    MORE STUFF    MORE STUFF
*/
var cog = window.console? window.console.log :function(){};
/**@param{number}k*/
function rui (k) {
  return Math.floor(Math.random() * k);
}
/**@param {string} msg*/
function alert_II(msg){
  var dog = document.createElement('dialog');
  var okb = document.createElement("button");
  okb.classList.add('alert_II');
  okb.textContent = "OK";
  SIGMA_addEventListener(okb, 'click', function (ev) {
    if (ev && ev.target && ev.target.parentElement && ev.target.parentElement.close)
      ev.target.parentElement.close();
  }, { once: true });
  dog.innerHTML = "";
  dog.insertAdjacentHTML('beforeend', msg);
  dog.appendChild(okb);
  dog.classList.add("alert_II");
  SIGMA_addEventListener(dog,'close',function(){dog.remove();},{once:true});
  window.document.body.appendChild(dog);
  dog.showModal();
  return dog;
}

var UPSTANDING_CITIZEN = !!(window.fetch);

/**
 * @param {EventTarget} eventTarget
 * @param {string} eventName
 * @param {EventListenerOrEventListenerObject} eventVector 
 * @param {AddEventListenerOptions|boolean=} options
 */
function SIGMA_addEventListener(eventTarget, eventName, eventVector, options) {
  if (eventTarget)
  if (eventTarget.addEventListener) {
    eventTarget.addEventListener(eventName, eventVector, options);
  } else if (typeof eventTarget.attachEvent === "function") {
    eventTarget.attachEvent("on" + eventName, eventVector);
  }
}

if (UPSTANDING_CITIZEN) {
Object.defineProperty(window, "at_outdex",{
  get:function(){
    return Boolean(document.getElementById("this_is_outdex"));
  }
});
Object.defineProperty(window, "at_chef", {
  get:function() {
    return Boolean(document.getElementById("actually_chef"));
  }
});
}

function popsize(win, hin){
  return 'popup,width=' + win + ',height=' + hin + ',left=' +
    ((window.screen.availWidth - win) / 2) + ',top=' +
    ((window.screen.availHeight - hin) / 2);
}
function xfsub() {
  var great = window.open('', 'result',popsize(800, 600));
  if (great) {
    goto_smart('/page/personality-exam/end-screen.html');
  } else {
    alert_II('no popup window. sad.');
  }
}
function xf_fill_randomly(sval){
  var xf = document.getElementById("xf");
  if (xf instanceof HTMLFormElement){
    var names = {};
    for (var i in xf.elements){
      if (xf[i]&& xf[i].name){
        names[xf[i].name] = true;
      }
    }
    for (var i in names) {
			var nit = xf.elements.namedItem(i);
      if (nit instanceof RadioNodeList) {
        var k = nit.length || 4;
        xf[i].value = (sval !== null && typeof sval !== "undefined") ? sval : rui(k);
      }
    }
  }
}
function goto_smart(url){
  if (at_chef) {
    window.consume_II(url);
    window.postconsume_II(url);
  } else
  if (at_outdex) {
    location.hash = url;
    consume(url);
  } else {
    location.assign(url);
  }
}

// some stuff that interacts with online

var some_json = function(response){return response.status<400&&response.json();};

function check_online(callback){
  if (UPSTANDING_CITIZEN)
  fetch('/api/users/info',{cache:"no-store"})
  .then(some_json)
  .then(function(jah){return typeof(callback)==='function'&&callback(jah);})
  ['catch'](console.error);
}

function post_storage(the_store){
  return fetch('/api/users/storage',{
    method:'POST',
    headers:{'Content-Type':'application/json'},
    body:JSON.stringify(the_store)
  })
  ['catch'](console.error);
}

function get_storage(){
  return fetch('/api/users/storage',{
    cache:'no-store'
  })
  .then(some_json)
  ['catch'](console.error);
}

// some stuff that has to run at page load

function checkIfBargainBin() {
  var removable_guy = document.getElementById('return_to_bargain_bin');
  if (window.location.pathname.includes
  && window.location.pathname.includes('/page/bargain-bin/')
  && window.location.pathname !== '/page/bargain-bin/other-links.html') {
    // we are in the bargain bin, but we are near the bottom 10% of the income bracket
    if (!removable_guy) {
      var insertable =
        '<div id="return_to_bargain_bin" style="position:absolute;top:0;left:47%;">\
        <a href="/page/bargain-bin/poverty.html" class="bro">\
          Return to the<br/>Bargain Bin\
        </a>\
      </div>';
      document.documentElement.insertAdjacentHTML('beforeend', insertable);
    }
  } else {
    // we are out of the bargain bin
		if (removable_guy) {
      removable_guy.remove();
    }
  }
}
window.checkIfBargainBin = checkIfBargainBin;

/**
 * @param {string} functionName 
 */
function windogManager(functionName) {
  return function dogSpawn() {
    var windog = window;
    if (typeof windog[functionName] === 'function') {
      windog[functionName]();
    } else {
      window.requestAnimationFrame(dogSpawn);
    }
  }
}
/**@param {string} url 
 * @param {callback_generic} callback
 */
function loadScript(url, callback) {
  var script = document.createElement('script');
  script.type = 'text/javascript';
  script.src = url;

  var done = false;

  script.onload = script.onreadystatechange = function () {
    if (!done && (!this.readyState || this.readyState === 'loaded' || this.readyState === 'complete')) {
      done = true;
      script.onload = script.onreadystatechange = null;
      if (typeof callback === 'function') {
        callback();
      }
    }
  };
  var head = document.getElementsByTagName('head')[0];
  head.appendChild(script);
}

if (!window.requestAnimationFrame) {
  window.requestAnimationFrame = function (callback) {
    return setTimeout(function () {
      callback(new Date().getTime());
    }, 16);
  };
}
if (!window.cancelAnimationFrame) {
  window.cancelAnimationFrame = function (id) {
    clearTimeout(id);
  };
}
/**@param {()=>boolean} checkFn
 * @param {callback_generic} callback
 */
function waitFor(checkFn, callback) {
  if (checkFn()) {
    callback();
  } else {
    setTimeout(function () {
      waitFor(checkFn, callback);
    }, 50);
  }
}
/**@param {callback_generic} fn */
function onPageReady(fn) {
  if (document.addEventListener) {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", fn, false);
    } else {
      typeof fn === 'function' && fn();
    }
  } else {
    if (document.readyState === "complete") {
      typeof fn === 'function' && fn();
    } else {
      window.attachEvent("onload", fn);
    }
  }
}
/**@param {*[]} arr 
 * @param {(item:*, index:number, array:*[])=>*} fn 
 */
function please_Map(arr, fn) {
  var result = [];
  for (var i = 0; i < arr.length; i++) {
    typeof fn === 'function' && result.push(fn(arr[i], i, arr));
  }
  return result;
}
/**
 * @param {string} tag
 * @param {string} className 
 * @param {Element=} root 
 */
function SIGMA_getElementByTagEtClassName(tag, className, root) {
  var elements = (root || document).getElementsByTagName(tag);
  var target = ' ' + className + ' ';

  for (var i = 0; i < elements.length; i++) {
    if ((' ' + elements[i].className + ' ').indexOf(target) !== -1) {
      return elements[i];
    }
  }
  return null;
}

function hasClass(el, cls) {
  return (' ' + el.className + ' ').indexOf(' ' + cls + ' ') !== -1;
}
function addClass(el, cls) {
  if (!hasClass(el, cls)) {
    el.className = el.className ? el.className + ' ' + cls : cls;
  }
}
function removeClass(el, cls) {
  if (hasClass(el, cls)) {
    var re = new RegExp('(\\s|^)' + cls + '(\\s|$)', 'g');
    el.className = el.className.replace(re, ' ').replace(/^\s+|\s+$/g, '');
  }
}
function toggleClass(el, cls, force) {
  if (typeof force === 'boolean') {
    if (force) {
      addClass(el, cls);
    } else {
      removeClass(el, cls);
    }
    return force;
  }
  if (hasClass(el, cls)) {
    removeClass(el, cls);
    return false;
  } else {
    addClass(el, cls);
    return true;
  }
}
/*
    STORAGE    STORAGE    STORAGE    STORAGE    STORAGE    STORAGE    STORAGE    STORAGE    STORAGE    STORAGE
*/
function WhichStorage() {
  var self = this;

  // true: use localStorage
  // false: use sessionStorage
  this.__defaultitem = {
    "username": false,
    "used": true,
    "jukebox_track_index": false,
    "audio_player_volume": false,
    "selch-index": false,
    "loop": false,
    "shuffle": false,
    "show_cowtools": false,
    "gain": false,
    "seinfeld_src": false,
    "seinfeld_ep": false,
    "seinfeld_volume": false,
    "seinfeld_time": false,
    "seinfeld_size": false,
    "somelinks": true,
    "settings": true,
    "soundboard_gain": true,
    "soundboard_open": true,
    "soundboard_lovelist": true,
    "soundboard_clockbot_enable": true,
    "soundboard_clockbot_channel_id": true
  };

  var raw = localStorage.getItem("settings");
  if (raw === null || typeof raw === "undefined") {
    raw = sessionStorage.getItem("settings");
  }
  var parsed = JSON.parse(raw);
  this.__item = (parsed !== null && typeof parsed !== "undefined")
    ? parsed
    : this.__defaultitem;

  // jank api
  this.__make_etters = function (name) {
    var obj = {};
    obj[name] = {
      get: function () {
        return this.__item[name] ? localStorage[name] : sessionStorage[name];
      },
      set: function (value) {
        if (this.__item[name]) {
          localStorage[name] = value;
        } else {
          sessionStorage[name] = value;
        }
      },
      enumerable: true
    };
    return obj;
  };

  this.__update = function (name, boolv) {
    if (name in self.__item) {
      var tmp = self.getItem(name);
      self.removeItem(name);
      self.__item[name] = boolv;
      self.setItem(name, tmp);
    }
    self.setItem("settings", JSON.stringify(self.__item));
  };

  // reset all settings if it's missing any keys
  var keystr = function (o) {
    return Object.keys(o).sort().join();
  };
  if (keystr(this.__item) !== keystr(this.__defaultitem)) {
    this.__item = this.__defaultitem;
  }

  for (var name in this.__item) {
    Object.defineProperties(this, this.__make_etters(name));
  }

  Object.defineProperties(this, {
    "__item": { enumerable: false, writable: false },
    "__make_etters": { enumerable: false, writable: false },
    "__update": { enumerable: false, writable: false }
  });

  this.__update();
}

// sane api
if (Object.defineProperty) {
  Object.defineProperty(WhichStorage.prototype, "length", {
    get: function () {
      return Object.keys(this.__item).length;
    }
  });
}

WhichStorage.prototype.clear = function () {
  localStorage.clear();
  sessionStorage.clear();
};

WhichStorage.prototype.getItem = function (keyName) {
  return this.__item[keyName]
    ? localStorage.getItem(keyName)
    : sessionStorage.getItem(keyName);
};

WhichStorage.prototype.key = function (index) {
  return Object.keys(this.__item)[index];
};

WhichStorage.prototype.removeItem = function (keyName) {
  localStorage.removeItem(keyName);
  sessionStorage.removeItem(keyName);
};

WhichStorage.prototype.setItem = function (keyName, keyValue) {
  if (this.__item[keyName]) {
    localStorage.setItem(keyName, keyValue);
  } else {
    sessionStorage.setItem(keyName, keyValue);
  }
};

if (window.localStorage && window.sessionStorage && window.JSON && Object.defineProperties) {
  window.whichStorage = new WhichStorage();
	var whichStorage = window.whichStorage;
}

/*
    we have to do the onPageReady down here for logistical reasons
*/
onPageReady(function () {
  document.createElement('MAIN');
  document.createElement('SECTION');
  document.createElement('DETAILS');
  document.createElement('SUMMARY');
  document.createElement('FOOTER');
  document.createElement('HEADER');
  insert_high_quality_html();
  insert_burger_html();
  checkIfBargainBin();
});
if (UPSTANDING_CITIZEN) {
  loadScript('/js/modern-kitchen.js', function () {});
}

/**
 * @typedef {(...x:*[])=>*} callback_generic
 */
