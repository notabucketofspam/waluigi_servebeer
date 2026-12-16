/*
    SOME HTML    SOME HTML    SOME HTML    SOME HTML    SOME HTML    SOME HTML    SOME HTML    SOME HTML    SOME HTML
*/
function inject_the_party() {
  var party_injection_string = 
    '<div id="party_zone">\
  <div id="funk_container" >\
    <input id="funk_button" type="button" value="Start the party">\
    <div class="div_pad_small scrollable_meter" onwheel="update_cycle_amount(event, null)"></div>\
    <div class="funk_meter scrollable_meter" id="another_funk_thing_idk" onwheel="update_cycle_amount(event, null)">\
      <input class="funk_meter_button" type="button" value="&#60;" id="funk_less">\
      <span id="funk_lvl_outer">Funk level: <span id="funk_level">25</span>%</span>\
      <input class="funk_meter_button" type="button" value="&#62;" id="funk_more">\
    </div>\
    <div class="scrollable_meter" onwheel="update_cycle_amount(event, null)" id="giga_funk_message">\
      Right-click to GIGA FUNK\
    </div>\
    <div id="reset_funk_msg" class="scrollable_meter" onwheel="update_cycle_amount(event, null)">\
      Shift+LMB to reset\
    </div>\
    <div class="scrollable_meter" onwheel="update_cycle_amount(event, null)">\
      <div class="funk_meter_box" id="funk_meter_box_prime">\
        <div class="funk_meter_bar" id="fmb_num_0"></div>\
      </div>\
    </div>\
    <div id="funk_meter_box_bravo"></div>\
  </div>\
  <div class="div_pad_small scrollable_meter" onwheel="update_cycle_amount(event, null)" style="height:4px;"></div>\
  <div id="jukebox_container">\
    <audio id="audio_player" hidden></audio>\
    <input id="audio_button" type="button" value="Insert mixtape">\
    <div class="div_pad_small scrollable_meter" onwheel="update_jukebox_volume(event)"></div>\
    <div id="jukebox_track_selection" class="scrollable_meter" onwheel="update_jukebox_volume(event)">\
      <input class="jukebox_track_button" type="button" value="&#60;" id="jukebox_back_track">\
      <span id="change_track">Change track</span>\
      <input class="jukebox_track_button" type="button" value="&#62;" id="jukebox_next_track">\
    </div>\
    <div class="div_pad_small scrollable_meter" onwheel="update_jukebox_volume(event)"></div>\
    <div id="jukebox_which_track">\
      <span class="scrollable_meter offwhite_in_burgmenu" id="jukebox_current_track" onwheel="update_jukebox_volume(event)"></span>\
    </div>\
    <div class="div_pad_small scrollable_meter" id="singular_jukebox_divider"\
         onwheel="update_jukebox_volume(event)"></div>\
    <div id="jukebox_volume_element" class="scrollable_meter" onwheel="update_jukebox_volume(event)">\
      <div id="jukebox_volume_box">\
        <div id="jukebox_volume_bar"></div>\
      </div>\
    </div>\
  </div>\
  <div class="div_pad_small scrollable_meter" id="another_jukebox_divider" onwheel="update_jukebox_volume(event)"></div>\
  <div id="album_area">\
    <span id="scroll_wheel_comment" class="scrollable_meter" onwheel="update_jukebox_volume(event)">(the scroll wheel is your friend)</span>\
    <div class="white_in_burgmenu" id="jukebox_loop_div">\
      <input type="checkbox" id="jukebox_loop_input"/>\
      <label for="jukebox_loop_input" id="loop_word">&#x2112;&#x2134;&#x2134;&wp;</label>\
    </div>\
    <div id="shuffle_or_nah" style="" class="white_in_burgmenu">\
      <input type="checkbox" id="jukebox_shuffle"/>\
      <label id="shuffle_label" for="jukebox_shuffle">&#x1F500;&#xFE0F;</label>\
    </div>\
    <select id="selch">\
      <option value="classic_mode">Classic Jukebox (7)</option>\
      <option value="bsc_prime_cuts">BSC Prime Cuts (204)</option>\
      <option value="pro_playlist">pro playlist (70)</option>\
      <option value="instru_metal">Some metal (132)</option>\
    </select>\
    <div class="white_in_burgmenu" id="change_album_message">Select<br/>playlist</div>\
    <details id="whats_in_this_playlist">\
      <summary>What&#39;s in this playlist?</summary>\
      <ol id="track_list_now"></ol>\
    </details>\
  </div>\
</div>';
  var meta_party = null;
  if (document.querySelector) {
    meta_party = document.querySelector("meta.meta_party");
  } else {
    meta_party = SIGMA_getElementByTagEtClassName('meta', 'meta_party');
  }
  if (meta_party) {
    meta_party.insertAdjacentHTML('beforebegin', party_injection_string);
  }
}

/*
    POWER-ON SELF TEST    POWER-ON SELF TEST    POWER-ON SELF TEST    POWER-ON SELF TEST    POWER-ON SELF TEST
*/
function FEATURE_partyInit() {
  // remember what we are
  inject_the_party();
  // remember who we are
  remember_me();

  // funk vectors
  var funk_button = document.getElementById("funk_button");
  if (funk_button) {
    SIGMA_addEventListener(funk_button, "click", toggle_cycling);
    SIGMA_addEventListener(funk_button, "contextmenu", dont_do_that);
    SIGMA_addEventListener(funk_button, "auxclick", function () { giga_funk(funk_more); });
  }

  var funk_more = document.getElementById("funk_more");
  var funk_less = document.getElementById("funk_less");
  if (funk_more && funk_less) {
    for (var i = 0; i < [funk_more, funk_less].length; i++) {
      var fb = [funk_more, funk_less][i];
      SIGMA_addEventListener(fb, "mousedown", update_cycle_amount_press);
      SIGMA_addEventListener(fb, "mouseup", update_cycle_amount_press);
      SIGMA_addEventListener(fb, "touchstart", update_cycle_amount_press);
      SIGMA_addEventListener(fb, "touchend", update_cycle_amount_press);
      SIGMA_addEventListener(fb, "auxclick", dont_do_that);
    }
  }
  if (funk_more) {
    SIGMA_addEventListener(funk_more, "auxclick", function () { giga_funk(funk_more); });
  }
  if (funk_less) {
    SIGMA_addEventListener(funk_less, "auxclick", function () { giga_funk(funk_less); });
  }

  // audio-related event vectors
  var audio_button = document.getElementById("audio_button");
  if (audio_button) {
    SIGMA_addEventListener(audio_button, "click", function (ev) {
      toggle_audio_text();
      set_audio_playing();
    });
  }

  var audio_player = document.getElementById("audio_player");
  if (audio_player) {
    SIGMA_addEventListener(audio_player, "ended", function (ev) { jukebox_change_track(0); });
    audio_player.volume = 0.15;
  }
  var jukebox_next_track = document.getElementById("jukebox_next_track");
  if (jukebox_next_track) {
    SIGMA_addEventListener(jukebox_next_track, "click", function (ev) { jukebox_change_track(1); });
  }
  var jukebox_back_track = document.getElementById("jukebox_back_track");
  if (jukebox_back_track) {
    SIGMA_addEventListener(jukebox_back_track, "click", function (ev) { jukebox_change_track(-1); });
  }

  var jvb = document.getElementById("jukebox_volume_bar");
  if (jvb) {
    SIGMA_addEventListener(jvb, 'pointermove', jvb_pointermove);
    SIGMA_addEventListener(jvb, 'pointerup', jvb_pointerup);
  }
  var jve = document.getElementById("jukebox_volume_element");
  if (jve) {
    SIGMA_addEventListener(jve, 'pointerdown', jve_pointerdown);
  }
  var jukebox_loop_input = document.getElementById("jukebox_loop_input");
  if (jukebox_loop_input) {
    SIGMA_addEventListener(jukebox_loop_input, "change", jli_change);
  }
  var jukebox_shuffle = document.getElementById("jukebox_shuffle");
  if (jukebox_shuffle) {
    SIGMA_addEventListener(jukebox_shuffle, "change", jsb_change);
  }

  // selch vectors
  var selch = document.getElementById("selch");
  if (selch) {
    SIGMA_addEventListener(selch, "change", selcho_onchange);
  }
  var track_list_now = document.getElementById("track_list_now");
  if (track_list_now) {
    SIGMA_addEventListener(track_list_now, "click", click_tracklistnow);
  }

  // scrolling event vectors
  if (document.getElementsByClassName) {
    var scrollable_meter_list = document.getElementsByClassName("scrollable_meter");
    for (var i = 0; i < scrollable_meter_list.length; i++) {
      var sm = scrollable_meter_list[i];
      SIGMA_addEventListener(sm, "mouseover", stop_scrolling_y);
      SIGMA_addEventListener(sm, "mouseout", start_scrolling_y);
      SIGMA_addEventListener(sm, "wheel", check_can_scroll);
    }
  }

  // this is the end of the function
}
window.FEATURE_partyInit = FEATURE_partyInit;

/**please, don't shake the lightbulb.*/
function dont_do_that(ev) {
  ev.preventDefault();
}

/*
    FUNK NICE COLORS    FUNK NICE COLORS    FUNK NICE COLORS    FUNK NICE COLORS    FUNK NICE COLORS    FUNK NICE COLORS
*/

// Functions stolen from Adafruit_NeoPixel
function ANP_rainbow_rgb(set_hue, set_sat, set_val) {
  var hue16 = Math.floor(((((set_hue % 360) + 360) % 360) / 360) * 65536);
  var sat = (typeof set_sat === "number") ? set_sat : 255;
  var val = (typeof set_val === "number") ? set_val : 255;

  var c = ANP_color_hsv(hue16, sat, val);
  var new_red =   (0xFF0000 & (c)) >>> 16;
  var new_green = (0x00FF00 & (c)) >>>  8;
  var new_blue =  (0x0000FF & (c)) >>>  0;
  return "rgb(" + new_red + "," + new_green + "," + new_blue + ")";
}
function ANP_color_hsv(hue, sat, val) {
  var r = (1 >>> 1), g = (1 >>> 1), b = (1 >>> 1);
  hue = (hue * 1530 + 32768) / 65536;
  if (hue < 510) {
    b = 0;
    if (hue < 255) {
      r = 255;
      g = hue;
    } else {
      r = 510 - hue;
      g = 255;
    }
  } else if (hue < 1020) {
    r = 0;
    if (hue < 765) {
      g = 255;
      b = hue - 510;
    } else {
      g = 1020 - hue;
      b = 255;
    }
  } else if (hue < 1530) {
    g = 0;
    if (hue < 1275) {
      r = hue - 1020;
      b = 255;
    } else {
      r = 255;
      b = 1530 - hue;
    }
  } else {
    r = 255;
    g = b = 0;
  }
  var v1 = 1 + val;
  var s1 = 1 + sat;
  var s2 = 255 - sat;
  return ((((((r * s1) >>> 8) + s2) * v1) & 0xff00) << 8) |
          (((((g * s1) >>> 8) + s2) * v1) & 0xff00) |
          (((((b * s1) >>> 8) + s2) * v1) >> 8);
}
var good_colors = window.CSS&& window.CSS.supports&& CSS.supports("background-color", "oklch(1 0.4 0)");
if (good_colors) {
  var rainbow_rgb = function(h) {
    return 'oklch(1 0.4 '+h+')';
  };
} else {
  var rainbow_rgb = function(h) {
		return ANP_rainbow_rgb(h, 255, 255);
  };
}

var cycle_amount = 25;
var whatever = 0;
var long_int;
var time_circle;
var now_cycling = false;
function toggle_cycling(ev){
  if (ev&&ev.shiftKey){
    clear_timers();
    reset_funk();
    return;
  }
  document.body.style.backgroundColor = "";
  if (long_int) {
    // we are stopping the flow of colours
    cancelAnimationFrame(long_int);
		long_int = null;
  } else {
    // cycling just like me fr
    time_circle = null;
		long_int = window.requestAnimationFrame(okfine);
  }
  now_cycling = !now_cycling;
	var funk_button = document.getElementById("funk_button"); if (!funk_button) return;
  funk_button.value = now_cycling ? "Stop it's too much":"Start the party";
}
function okfine(timestamp) {
  if (time_circle === null) {
		time_circle = timestamp;
  }
  var timescale = (timestamp - time_circle)*0.06;
  time_circle = timestamp;
  whatever+=cycle_amount*timescale/20;
  document.body.style.backgroundColor = rainbow_rgb(whatever);
  long_int = window.requestAnimationFrame(okfine);
}

/*
    FUNK METER BAR    FUNK METER BAR    FUNK METER BAR    FUNK METER BAR    FUNK METER BAR    FUNK METER BAR
*/
function update_funk_meter_bar(element, delta) {
  var fmb_list = document.getElementsByClassName("funk_meter_bar");
  var funk_meter_bar_width_total = 2 * cycle_amount;
  if (typeof update_funk_meter_bar.negative == "undefined")
    update_funk_meter_bar.negative = false;
  if ((!cycle_amount && (delta > 0))||(cycle_amount>0)) {
    update_funk_meter_bar.negative = false;
    element.style.backgroundColor = "#22bb22";
  } else
  if ((!cycle_amount && (delta < 0))||(cycle_amount<0)) {
    update_funk_meter_bar.negative = true;
    element.style.backgroundColor = "#bb2222";
  }
  if (update_funk_meter_bar.negative)
    funk_meter_bar_width_total *= -1;
  var fmbw_overflow = funk_meter_bar_width_total % window.innerWidth;
  if (Math.abs(fmbw_overflow)<2 && (fmb_list.length != 1)
    &&((delta<0&&!update_funk_meter_bar.negative)||(delta>0&&update_funk_meter_bar.negative))) {
    element.parentNode.removeChild(element);
    return;
  }
  if (Math.abs(fmbw_overflow)<2 && (cycle_amount != 0)) {
    spawn_funk_meter_bar(element);
    return;
  }
  element.style.width = ((fmbw_overflow) + "px");
}
function spawn_funk_meter_bar(element) {
  var fmb_list = document.getElementsByClassName("funk_meter_bar");
	var box_bravo = document.getElementById("funk_meter_box_bravo"); if (!box_bravo) return;
  var nu_div = '<div class="funk_meter_bar" id="fmb_num_'+(fmb_list.length)+'" style="margin: 4px 0px; width: 0px; background-color: '+(element.style.backgroundColor)+';"></div>';
  box_bravo.insertAdjacentHTML("beforeend", nu_div);
}
function reset_funk() {
	var box_bravo = document.getElementById("funk_meter_box_bravo"); if (!box_bravo) return;
	var funk_level = document.getElementById("funk_level"); if (!funk_level) return;
  box_bravo.replaceChildren();
  update_funk_meter_bar.negative = false;
  cycle_amount = 25;
  document.getElementById("fmb_num_0").style="";
  funk_level.innerText = 25;
}

/*
    FUNK USER INPUT    FUNK USER INPUT    FUNK USER INPUT    FUNK USER INPUT    FUNK USER INPUT    FUNK USER INPUT
*/
var time_handles = [];

function update_cycle_amount(ev, el) {
  var fmb_list = document.getElementsByClassName("funk_meter_bar");
	var funk_level = document.getElementById("funk_level"); if (!funk_level) return;
  var gca_initial = cycle_amount;
  if (ev)
    cycle_amount += (ev.deltaY < 0) ? (1) : (-1);
  if (el)
    cycle_amount += (el.getAttribute("value") === ">") ? (1) : (-1);
  funk_level.innerHTML = (cycle_amount);
  update_funk_meter_bar(fmb_list[fmb_list.length - 1], (cycle_amount - gca_initial));
}
function update_cycle_amount_press(ev) {
  if ((ev.type == "mousedown"&&!ev.shiftKey) || ev.type == "touchstart")
    time_handles.push(setInterval(update_cycle_amount, 25, null, this));
  else if (ev.type == "mouseup" || ev.type == "touchend"||(ev.type == "mousedown"&&ev.shiftKey))
    clearInterval(time_handles.pop());
}
function clear_timers(){
  for (var i = 0; i < time_handles.length; i++) {
    clearInterval(time_handles[i]);
  }
  time_handles.length = 0;
}

/*
    GIGA FUNK    GIGA FUNK    GIGA FUNK    GIGA FUNK    GIGA FUNK    GIGA FUNK    GIGA FUNK    GIGA FUNK    GIGA FUNK
*/
function giga_funk(which_funk, how_much) {
  var _which_funk = (which_funk !== null && typeof which_funk !== "undefined") ? which_funk : funk_more;
  var _how_much = (how_much !== null && typeof how_much !== "undefined") ? how_much : 39;
  for(var i=0;i<_how_much;i++)
    _which_funk.dispatchEvent(new Event("mousedown"));
  return "hell yeah";
}

/*
    JUKEBOX    JUKEBOX    JUKEBOX    JUKEBOX    JUKEBOX    JUKEBOX    JUKEBOX    JUKEBOX    JUKEBOX    JUKEBOX
*/
var classic_jukebox = [
  "Adhesive Wombat - Chodge Darger.mp3",
  "Jellyfish Jam.mp3",
  "Linkin Park - Numb (80's Remix).mp3",
  "Maurizio De Jorio - Running in the 90's.mp3",
  "Mile High Club (JC2).mp3",
  "Noma - Brain Power.mp3",
  "\u307F\u304D\u3068P - 39\u307F\u3085\u30FC\u3058\u3063\u304F! feat. \u521D\u97F3\u30DF\u30AF.mp3"
];
var jukebox_track_index = 0;
var jukebox_track_list = classic_jukebox;
var current_prefix = "/resource/jukebox-tracks/";
var current_filetype = ".mp3";

function toggle_audio_text(force) {
	var audio_button = document.getElementById("audio_button"); if (!audio_button) return;
  toggleClass(audio_button, "active", force);
  if (hasClass(audio_button, "active")) {
    audio_button.setAttribute("value", "Get it outta here");
  } else {
    audio_button.setAttribute("value", "Insert mixtape");
  }
}
function set_audio_playing() {
	var audio_button = document.getElementById("audio_button"); if (!audio_button) return;
  var audio_player = document.getElementById("audio_player");	if (!audio_player) return;
  if (hasClass(audio_button, "active")) {
    if (audio_player.play) {
      var playPromise = audio_player.play();
      if (playPromise && playPromise['catch']) {
        playPromise['catch'](function () {});
      }
    }
    toggle_playing_class(true);
  } else {
    audio_player.pause();
    toggle_playing_class(false);
  }
}
function toggle_playing_class(force) {
  var track_list_now = document.getElementById("track_list_now");
  if (track_list_now) {
		var very_active_el = SIGMA_getElementByTagEtClassName('li', 'very_active', track_list_now);
    if (very_active_el) {
      toggleClass(very_active_el, "playing", force);
    }
  }
}

function toggle_very_active(force) {
  var track_list_now = document.getElementById("track_list_now");
  if (!track_list_now) return;
  var now_tracks = track_list_now.getElementsByTagName("li");
  if (now_tracks[jukebox_track_index])
  toggleClass(now_tracks[jukebox_track_index], "very_active", force);
  if (force)
    now_tracks[jukebox_track_index].scrollIntoView({block:"nearest",inline:"nearest"});
}
function jukebox_change_track(which_way) {
  var jukebox_loop_input = document.getElementById("jukebox_loop_input");
if (jukebox_loop_input)
  if (which_way === 0 && jukebox_loop_input.checked)
    return;
  toggle_playing_class(false);
  toggle_very_active(false);
	var jukebox_shuffle = document.getElementById("jukebox_shuffle");
  if (jukebox_shuffle&& jukebox_shuffle.checked){
    jukebox_track_index = rui(jukebox_track_list.length);
  } else {
    if (which_way === 0 || which_way === 1) {
      ++jukebox_track_index;
      if (jukebox_track_index == jukebox_track_list.length)
        jukebox_track_index = 0;
    } else {
      --jukebox_track_index;
      if (jukebox_track_index < 0)
        jukebox_track_index = jukebox_track_list.length - 1;
    }
  }
  toggle_very_active(true);
  jukebox_load_audio();
}

var nurnex = /^\d\d\d /;
function jukebox_load_audio() {
	var jukebox_current_track = document.getElementById("jukebox_current_track"); if (!jukebox_current_track) return;
  var audio_player = document.getElementById("audio_player"); if (!audio_player) return;
  if (window.whichStorage)
    window.whichStorage["jukebox_track_index"] = jukebox_track_index;
  jukebox_current_track.innerText = jukebox_track_list[jukebox_track_index].replace(nurnex,"");
  audio_player["src"]= current_prefix + jukebox_track_list[jukebox_track_index] + current_filetype;
  audio_player.load();
  set_audio_playing();
}

// -------------------------- jukebox volume things ----------------------------

function jve_pointerdown(ev) {
  set_volobar(ev.offsetX / 500);
  var jvb = document.getElementById("jukebox_volume_bar");
  if (jvb) {
    jvb.setPointerCapture(ev.pointerId);
    jvb.style.cursor = "grabbing";
  }
}
function jvb_pointerup(ev) {
  var jvb = document.getElementById("jukebox_volume_bar");
  if (jvb) {
    jvb.releasePointerCapture(ev.pointerId);
    jvb.style.cursor = 'grab';
  }
}
function jvb_pointermove(ev) {
	var jvb = document.getElementById("jukebox_volume_bar");
  if (jvb&& jvb.hasPointerCapture(ev.pointerId)) {
    set_volobar(ev.offsetX / 500);
  }
}
function update_jukebox_volume(event) {
	var audio_player = document.getElementById("audio_player"); if (!audio_player) return;
  var new_volume = audio_player.volume;
  if (event.type === "wheel")
    new_volume += (event.deltaY < 0) ? 0.004 : -0.004;
  else {
    // new_volume += ((event.touches[0].pageX > touch_start[0])?1:-1)/600;
  }
  if (new_volume < 0.0)
    new_volume = 0.0;
  else if (new_volume > 1.0)
    new_volume = 1.0;
  set_volobar(new_volume);
}
function set_volobar(new_volume) {
	var audio_player = document.getElementById("audio_player"); if (!audio_player) return;
  new_volume = Math.min(1, Math.max(new_volume,0));
  audio_player.volume = new_volume;
  if (window.whichStorage) {
    window.whichStorage["audio_player_volume"] = new_volume;
  }
  jukebox_volume_bar.style.width = (audio_player.volume * 500)+"px";
}

/*
    JUKEBOX SELECT PLAYLIST    JUKEBOX SELECT PLAYLIST    JUKEBOX SELECT PLAYLIST    JUKEBOX SELECT PLAYLIST
*/
function selcho_onchange(ev) {
  jukebox_track_index = 0;
  if (window.whichStorage) {
    window.whichStorage["selch-index"] = ev.target.selectedIndex;
}
  selcho_playlist(ev.target.value);
}
function smap(s,i){return '<li value="'+(i+1)+'" class>'+(s.replace(nurnex,""))+'</li>';};
function selcho_playlist(nemo){
  if (!album||!album[nemo])return;
  jukebox_track_list = album[nemo].track_list;
  current_prefix = album[nemo].prefix;
  current_filetype = album[nemo].filetype;
	var jukebox_shuffle = document.getElementById("jukebox_shuffle");
  if (jukebox_shuffle&& jukebox_shuffle.checked){
    jukebox_track_index = rui(jukebox_track_list.length);
  }
  var snapple = please_Map(jukebox_track_list, smap);
  if (typeof album[nemo].segments !== "undefined") {
    /**@type {{[seg:string]:number[]}}*/
		var segments = album[nemo].segments;
    var splice_offset = 0;
    for (var seg in segments) {
      var k = seg;
      var v = segments[seg];
      if (segments.hasOwnProperty(k))
        snapple.splice((splice_offset++) + v[0],0,''+(v[0]?"<hr/>":"")+'<b>'+(k)+'</b>');
    }
  }
  var track_list_now = document.getElementById("track_list_now");
  if(track_list_now)
    track_list_now.innerHTML = snapple.join('');
  toggle_very_active();
  jukebox_load_audio();
  scroll_tln(true);
}

function click_tracklistnow(ev) {
  if (ev&&ev.target)
  if (ev.target.tagName === 'LI'){
    specify_track(ev.target);
  } else if (ev.target.tagName === 'B'){
    specify_track(ev.target.nextElementSibling);
  }
}
function specify_track(el){
  if (hasClass(el, "very_active")){
    toggle_audio_text();
    set_audio_playing()
  } else {
    toggle_very_active();
    jukebox_track_index = +el.value - 1;
    toggle_very_active();
    toggle_audio_text(true);
    jukebox_load_audio();
  }
}
function scroll_tln(to_top){
  var track_list_now = document.getElementById("track_list_now");
  if (!track_list_now) return;
  if (to_top){
    track_list_now.scroll(0,0);
  } else {
    var now_tracks = document.getElementById("track_list_now").getElementsByTagName("li");
    var box_coord = track_list_now.getBoundingClientRect();
    var now_coord = now_tracks[jukebox_track_index].getBoundingClientRect();
    var scroll_this_much = now_coord.y - box_coord.y - 161;
    track_list_now.scrollBy(0,scroll_this_much);
  }
}

/*
    REMEMBER ME    REMEMBER ME    REMEMBER ME    REMEMBER ME    REMEMBER ME    REMEMBER ME    REMEMBER ME    REMEMBER ME
*/
function jli_change(ev) {
  if (window.whichStorage) {
    window.whichStorage["loop"] = ev.target.checked | 0;
  }
  set_audio_loop();
}
function set_audio_loop() {
	var jukebox_loop_input = document.getElementById("jukebox_loop_input"); if (!jukebox_loop_input) return;
	var audio_player = document.getElementById("audio_player"); if (!audio_player) return;
  audio_player.loop = jukebox_loop_input.checked;
}
function jsb_change(ev) {
  if (window.whichStorage) {
    window.whichStorage["shuffle"] = ev.target.checked | 0;
  }
}
function remember_me(){
  if (!window.whichStorage)return;
  set_volobar(Number(window.whichStorage.getItem("audio_player_volume")||0.15));
  jukebox_track_index = Number(window.whichStorage.getItem("jukebox_track_index")||0);
  var sid = Number(window.whichStorage.getItem("selch-index") | 0);
  var selch = document.getElementById("selch");
  if (selch) {
    selch[sid].selected = true;
    selcho_playlist(selch[sid].value);
  }
  var do_loop = Number(window.whichStorage.getItem("loop") || 0);
  var jukebox_loop_input = document.getElementById("jukebox_loop_input");
	if (jukebox_loop_input)
    jukebox_loop_input.checked = Boolean(do_loop);
  set_audio_loop();
  var do_shuffle = Number(window.whichStorage.getItem("shuffle") || 0);
  var jukebox_shuffle = document.getElementById("jukebox_shuffle");
  if (jukebox_shuffle) {
    jukebox_shuffle.checked = Boolean(do_shuffle);
  }
}

/*
    SCROLLING    SCROLLING    SCROLLING    SCROLLING    SCROLLING    SCROLLING    SCROLLING    SCROLLING    SCROLLING
*/
var full_doc_html = document.documentElement;
var can_scroll = true;
function stop_scrolling_y(event) {
  can_scroll = false;
}
function start_scrolling_y(event) {
  can_scroll = true;
}
function check_can_scroll(ev) {
  if (!can_scroll)
    ev.preventDefault();
}

/*
    ALBUM SELECT    ALBUM SELECT    ALBUM SELECT    ALBUM SELECT    ALBUM SELECT    ALBUM SELECT    ALBUM SELECT
*/
var album = {
  classic_mode:{
    prefix:"/resource/jukebox-tracks/",
    filetype:".mp3",
    track_list:["Adhesive Wombat - Chodge Darger","Jellyfish Jam","Linkin Park - Numb (80's Remix)","Maurizio De Jorio - Running in the 90's","Mile High Club (JC2)","Noma - Brain Power","\u307F\u304D\u3068P - 39\u307F\u3085\u30FC\u3058\u3063\u304F! feat. \u521D\u97F3\u30DF\u30AF"]
  },
  bsc_prime_cuts:{
    prefix:"https://idazntksvlmn.objectstorage.us-ashburn-1.oci.customer-oci.com/n/idazntksvlmn/b/waluigi_servebeer/o/jams/BSC%20Prime%20Cuts/",
    filetype:".mp3",
    segments:{
      "Beats to Yeet By": [0,22],
      "The Nippon Special": [22,44],
      "33\u2153 RPM": [44,53],
      "C++": [53,61],
      "Juh": [61,74],
      "Gamer": [74,88],
      "English": [88,100],
      "Netburst": [100,111],
      "Metals": [111,129],
      "Normal Music": [129,139],
      "Doot": [139,149],
      "some stuff idk": [149,161],
      "EVGA GTX 1080 FTW": [161,173],
      "junk": [173,204]
    },
    track_list:["001 Adhesive Wombat - Chodge Darger","002 At Doom's Gate (DOOM E1M1, Eurobeat Remix)","003 Bag Raiders - Shooting Stars","004 Breakbot - Baby I'm Yours","005 Calling (TWEWY)","006 Daft Punk - Harder, Better, Faster, Stronger","007 Danny Baranowsky - Mausoleum Mash","008 Danny Baranowsky - Six Feet Thunder","009 Darude - Sandstorm","010 Dave Rodgers - Deja Vu","011 Duck Sauce - Barbra Streisand","012 Hybrid (TWEWY)","013 Kentaro Ishizaka - Waluigi Pinball (Super Smash Bros Brawl)","014 Linkin Park - Numb (80's Remix)","015 Maurizio De Jorio - Running in the 90's","016 Mystery Skulls - Freaking Out","017 Mystery Skulls - Ghost","018 NOMA - Brain Power","019 Satellite High - The Bus Is Late","020 Sunstroke Project and Olia Tira - Run Away (Moldova)","021 Toby Fox - Core (Undertale)","022 Waluigi Pinball (Eurobeat remix)","023 LamazeP - Triple Baka","024 MikitoP - 39 Music","025 Neon Genesis Evangelion Opening Theme","026 Ievan Polkka","027 LamazeP - Popipo","028 JAM Project - The Hero (One Punch Man Opening Theme)","029 Orangestar - Star Night Snow","030 Caramella - Caramelldansen","031 il vento d'oro (JoJo's Bizarre Adventure)","032 Fukkireta","033 ryo - World is Mine","034 UN Owen Was Her (Touhou)","035 Hachioji P - Kimagure Mercy","036 Akari Nanawo - Useless Angel","037 Someday (TWEWY)","038 DECO 27 - Ai","039 Bad Apple","040 Renai Circulation","041 emon(tes) - Dreamin Chuchu","042 Teto territory","043 Li-Sa-X - Little Wings","044 DECO 27 - HIBANA","045 Crush 40 - Escape From the City","046 Smash Mouth - All Star","047 Smash Mouth - Hot","048 Smash Mouth - Walkin' On The Sun","049 Ween - Ocean Man","050 DMX - X Gon Give It To Ya","051 Eminem - Lose Yourself (Uncensored)","052 NWA - Fuck Tha Police","053 NWA - Straight Outta Compton","054 At Doom's Gate (DOOM E1M1, Mick Gordon 2016)","055 Karl Flodin - Crystal Mines (Clustertruck)","056 Linus - SYS64738 DAYS","057 MASTER BOOT RECORD - AUTOEXEC_BAT","058 MASTER BOOT RECORD - FILES=666","059 MASTER BOOT RECORD - IRQ 10 3DFX","060 Mick Gordon - Rip and Tear (DOOM 2016)","061 RushJet1 - Serris (Metroid Fusion, synth remix)","062 a-ha - Take On Me","063 David Hasselhoff - True Survivor","064 Dead Or Alive - You Spin Me Round","065 Erasure - Chains of Love","066 Marvin Gaye and Tammi Terrell - Ain't No Mountain High Enough","067 Queen - Don't Stop Me Now","068 Rick Astley - Never Gonna Give You Up","069 Talking Heads - Once in a Lifetime","070 Midnight Oil - Run By Night","071 Yes - Roundabout","072 Men at Work - Land Down Under","073 Hawaii Five-O Theme","074 Herbie Hancock - Chameleon","075 dj-Jo - Gourmet Race","076 Snoop Dogg - Smoke Weed Everyday (dubstep remix)","077 Coconut Mall (MKW)","078 Creative Exercise (Mario Paint)","079 LiterallyNoOne - Megalovania but it's in 6-8 Time","080 Kelly Bailey - Apprehension and Evasion (Half-Life 2)","081 Soviet Connections (Grand Theft Auto 4)","082 Jerry Martin and Marc Russo - The Sims Buy Mode 1","083 Kevin DeYoe - The Mall (Zombie Estate 2)","084 Shopping Theme (Little Inferno)","085 Wii Shop Channel","086 Pizza Theme (Spider-Man 2 The Game)","087 Vargskelethor - Beef Zone","088 Vargskelethor - Glass of Milk","089 Chum Drum Bedlum","090 Daler Mehndi - Tunak Tunak Tun","091 Dio - Aye (ft Sef)","092 Japanese Beach (Nintendo DS)","093 Lindsey Stirling and Peter Hollens - The Dovahkiin (TESV)","094 Luis Fonsi - Despacito","095 O-Zone - Dragostea Din Tei (Numa Numa)","096 Super Smash Bros Brawl Main Theme","097 The Red Army Choir - National Anthem Of USSR","098 Theophany - Gravity","099 BTS - ON","100 Quad City DJ's - Space Jam","101 LiterallyNoOne - Golden Sins","102 Big Blue (SSBM)","103 Final Destination (Smash 64)","104 Meta Crystal (Smash 64)","105 At Doom's Gate (DOOM E1M1, 1993)","106 Duke Nukem 3D Main Theme","107 Fearofdark - Rolling Down The Street, In My Katamari","108 Guile's Theme (SF2)","109 Kitsune2 - Rainbow Tylenol","110 Naruto - Artificial Intelligence Bomb","111 Toby Fox - Megalovania","112 Animals As Leaders - Tempting Time","113 At Doom's Gate (DOOM E1M1, RichaadEB and ToxicxEternity)","114 Blotted Science - Narcolepsy","115 Cloudkicker - We're goin' in, We're going down","116 Electrocution 250 - Brainscraper","117 Ghost BC - Miasma","118 Haunted Shores - Harrison Fjord","119 Intervals - Belvedere","120 Intervals - Mata Hari","121 Intervals - Slight of Hand","122 Jason Kui - Polarized","123 Liminal - One's Glow","124 Obscura - Orbital Elements","125 Pomegranate Tiger - Boundless","126 Russian Circles - Arluck","127 Scale The Summit - Atlas Novus","128 TOOL - Triad","129 Vildhjarta - Phobon Nika","130 Seinfeld main theme","131 Biggie Smalls - Come On (ft Thomas the Tank Engine)","132 BotanicSage - Baby Got Cornered","133 BotanicSage - Let It Go, Waluigi","134 RosalinaSama - Skeet Skeet Canyon","135 Shoopfex - Soulja Baka","136 Smash Mouth - All Star (negative harmony remix)","137 Tokyo Megaplex - How Low Can You Smash Bro","138 We Are Number One (LazyTown - The Video Game)","139 Horses in Your Wifi","140 At Doom's Gate (DOOM E1M1, Doot edition)","141 Dream Land 64","142 insaneintherainmusic - Big Blue","143 insaneintherainmusic - Green Hill Zone","144 John Coltrane - Mr P C","145 Laurie Johnson - Happy Go Lively","146 Luigi Raceway (MK64)","147 Monsters Inc theme","148 Pepsi Man Theme","149 Tank (Cowboy Bebop)","150 At Doom's Gate (DOOM E1M1, synthwave cover)","151 Cage The Elephant - Ain't No Rest for the Wicked","152 Drill Queen - Born Depressed","153 Jim's Big Ego - Stress","154 Last Surprise (Persona 5)","155 Lemon Demon - Modify","156 The Heavy - Short Change Hero","157 JEDDI - Heartbeat (Cool Dudes Edition)","158 Mujo - Tokyo Strip Club","159 Minako Hamano and Akira Fujiwara - Underwater Depths (Metroid Fusion)","160 Chon - Pitch Dark","161 Zoo Strategies - Am I Just a Bunch of Particles That Thinks it's a Bunch of Particles","162 Alect Squadron (ACX)","163 At Doom's Gate (DOOM E1M1, guitar cover)","164 Big Blue (F-Zero, remix)","165 Breaking Benjamin - Blow Me Away (Instrumental Version)","166 Fire Youngman (AC2)","167 Golden Forest (1080 Snowboarding)","168 Incubus - Follow (Instrumental)","169 Ken's Theme (Street Fighter V)","170 Mute City (Super Smash Bros Melee)","171 Tetsukazu Nakanishi - Comona","172 Shreddin' (Halo CE)","173 Splattack (guitar cover)","174 I'm so fresh you can suck my nuts","175 Alpharad - Science Museum","176 Castle Crashers Main Theme","177 Gorillaz - Feel Good Inc","178 Lemon Demon - The Ultimate Showdown of Ultimate Destiny","179 Heyeyeyey (the original)","180 Bailey Simone - Crunk Channel","181 DragonForce - Through The Fire And Flames","182 John Cena - The Time is Now","183 Franz Richter - In The Hall Of The Mountain King","184 F O O D C O U R T 97- S H O W C A S E 97","185 Gentle Breeze (Trauma Center 2)","186 John Williams - Cantina Band","187 Lemon Demon - Knife Fight","188 Los Dos Laredos Acordeones","189 Martin O'Donnell and Michael Salvatori - Halo CE Main Theme","190 Martin O'Donnell and Michael Salvatori - Halo Reach Overture","191 More Gun (TF2)","192 Adventure Line (The Stanley Parable)","193 Murray Head - One Night In Bangkok","194 Route 225 (DPP 80's remix)","195 The Pelones - Lancer's Theme","196 Todd Snider - Beer Run","197 Weird Al Yankovic - Hardware Store","198 Turret Wife Serenade (Portal 2)","199 Windows XP Installation Music","200 Saint Seduce - 3 AM","201 Namco Sounds - Schizophrenic","202 Parov Stelar - Chambermaid Swing","203 Zame - Sinnoh Underground (Remastered)","204 Red Vox - Scoot The Burbs"]
  },
  pro_playlist:{
    prefix:"https://idazntksvlmn.objectstorage.us-ashburn-1.oci.customer-oci.com/n/idazntksvlmn/b/waluigi_servebeer/o/jams/pro%20playlist/",
    filetype:".ogg",
    track_list:["300 This is Sparta","AllStar","AMERICA","Ants In My Eyes Johnson","Bag Raiders - Shooting Stars","Barbra Streisand","Batman Theme Song Trap Remix","Big Bill Hell_s","Biggie Smalls feat. Thomas the Tank Engine","Chum Drum Bedrum","cooking by the book remix  ft lil jon","Daler Mehndi - Tunak Tunak Tun","Darude - Sandstorm","DK Rap","DOOMfeld","dreamland","Eminem - Mom_s Spaghetti","Epic Sax Guy","Everybody_s Circulation","Fresh Prince of Bel Air (Trap Remix)","Golden Forest (1080 Snowboarding)","Halo CE - Shreddin","Happy-Go-Lively","Hechizeros Band - El Sonidito","Heyeyeyey the original","hoth_sunday","Initial D - Deja Vu","Jean Jacques Perrey - Brazilian Flower","John Cena_s 2014 Theme Song - The Time is Now (You Can_t See Me)","Kazoo Kid - Trap Remix","Ken_s Theme","Keyboard Cat","Knuckles from K-.-N-.-U-.-C-.-K-.-L-.-E-.-S. _ Knuckles [Full Version _ Knuckles]","Lil_ Bits","Mesothelioma","MitchiriNeko March","Mute City","National Anthem of USSR","Numa Numa","Nyan Cat","Ocean Man","Pepsi Man","Pokemon - Double Trouble","Quad City DJ_s - Space Jam","RASPUTIN","Ravioli Remix","real fake doors","Rick Astley - Never Gonna Give You Up","Running in the 90_s","Science Museum","Skeet Skeet Canyon","Smash Mouth - Hot","Smoke weed every day","SPLATTACK","Spongebob - Jellyfish Jam (Bass Boosted)","Spongebob Trap Remix","Super Spice Bros 2","The Trashmen - Surfin Bird - Bird Is The Word","Thomas Gon_ Give It To Ya","Troll Song","Turbulent Juice","Two Brothers","Uptown Puffs","Uziko Kolo","Waluigi Pinball","warthog song","We Are Number One - LazyTown- The Video Game","Wii Shop Channel","Yee","You reposted in the wrong neighborhood"]
  },
  instru_metal:{
    prefix:"https://idazntksvlmn.objectstorage.us-ashburn-1.oci.customer-oci.com/n/idazntksvlmn/b/waluigi_servebeer/o/jams/Instru-metal/",
    filetype:".mp3",
    track_list:["001 Russian Circles - 309","002 Lee McKinney - A Neverending Explosion","003 Sarah Longfield - A New Discovery","004 Exodus - A Perpetual State of Indifference","005 The Sword - Acheron - Unearthing The Orb","006 Liquid Tension Experiment - Acid Rain","007 Russian Circles - Arluck","008 Scale The Summit - Atlas Novus","009 Monkey3 - Axis","010 Wuthering Heights - Bad Hobbits Die Hard","011 High On Fire - Bat Salad","012 Quiet Riot - Battle Axe","013 Earthless - Black Heaven","014 Ethan Brosh - Blade Runner","015 Pomegranate Tiger - Boundless","016 Electrocution 250 - Brainscraper","017 Andy James - Burn It Down","018 Animals as Leaders - Cafo","019 Sarah Longfield - Cataclysm ","020 Earth - Cats on the Briar","021 Pelican - Cold Hope","022 Cacophony - Concerto","023 Testament - Confusion Fusion","024 Set and Setting - Coping","025 Death - Cosmic Sea","026 Chimp Spanner - Dark Age of Technology","027 Oh Hiroshima - Darkroom Aesthetics","028 Russian Circles - Death Rides a Horse","029 The Ocean - Demersal- Cognitive Dissonance (Instrumental Version)","030 Oceano - Depths","031 Tony MacAlpine - Dream Mechanism","032 Cloudkicker - Dysphoria","033 Night Verses - Earthless","034 God Is An Astronaut - Echoes","035 Pelican - Ephemeral","036 Van Halen - Eruption (2015 Remaster)","037 Gus G. - Fearless","038 Steve Vai - For the Love of God","039 Cain's Offering - Gather The Faithful","040 Iron Maiden - Genghis Khan","041 Anup L. Sastry - Ghost","042 Helloween - Grapowski's Malmsuite 1001","043 Haunted Shores - Harrison Fjord","044 Cloudkicker - Here, Wait a Minute! Damn It!","045 Running Wild - Highland Glory (The Eternal Fight)","046 Evile - Hundred Wrathful Deities","047 Intervals - I'm Awake","048 Joe Stump - In for the Kill","049 Exhorder - Incontinence","050 Marty Friedman - Inferno","051 Lee McKinney - Infinite Mind","052 Sepultura - Inquisition Symphony","053 Megadeth - Into The Lungs Of Hell (Remastered)","054 Tides From Nebula - It Takes More Than One Kind Of Telescope To See The Light","055 Jeff Loomis - Jato Unit","056 Kyuss - Jumbo Blimp Jumbo","057 Rush - La Villa Strangiato","058 Rhapsody Of Fire - Labyrinth of Madness","059 Li-Sa-X - Little Wings (feat. YOYO)","060 Toundra - Magreb","061 Equilibrium - Mana","062 The Sword - March Of The Lor","063 ISIS - Maritime","064 Ghost B.C. - Miasma","065 Pelican - Midnight and Mescaline","066 Russian Circles - Milano","067 Latitudes - Myth Cathexis","068 Steve Morse Band - Name Dropping","069 Blotted Science - Narcolepsy","070 Mastery - Nevermore","071 Buckethead & Friends - Nottingham Lace","072 Pomegranate Tiger - Ocean - II. Maelstrom","073 Agalloch - Odal","074 Scale The Summit - Odyssey","075 Exivious - One's Glow","076 Obscura - Orbital Elements","077 Metallica - Orion (Instrumental)","078 Nita Strauss - Our Most Desperate Hour","079 Anup L. Sastry - Pariah (feat. Nicholas Llerandi)","080 Jason Becker - Perpetual Burn","081 Vildhjarta - Phobon Nika","082 Chon - Pitch Dark","083 Jason Kui - Polarized","084 Monkey3 - Prism","085 Bangladeafy - Prisoner Swap","086 Cloudkicker - Push It Way Up!","087 Tony MacAlpine - Pyrokinesis","088 Black Sabbath - Rat Salad","089 Obituary - Redneck Stomp","090 Marty Friedman - Ripped","091 Jeff Loomis - Sacristy","092 Lee McKinney - Skylasher","093 Tia Carrera - Slave Cylinder","094 Sannhet - Sleep Well","095 Apocalyptica  - Somewhere Around Nothing","096 Buckethead - Soothsayer","097 Ice Age - Spare Chicken Parts (Instrumental)","098 Joe Stump - Speed Metal Messiah","099 Set and Setting - Spiraling Uncertainties","100 Ritchie Blackmore - Still I'm Sad","101 Manowar - Sting of the Bumblebee","102 Dream Theater - Stream of Consciousness","103 Blotted Science - Synaptic Plasticity","104 Racer X - Technical Difficulties","105 Animals as Leaders - Tempting Time","106 Cynic - Textures","107 Metallica - The Call Of Ktulu","108 Earth - The Colour of Poison","109 Shylmagoghnar - The Dawn of Motion","110 In Flames - The Jester's Dance","111 Chimp Spanner - The Mirror","112 Narnia - The Return of Aslan","113 Savatage - The Storm","114 Lee McKinney - The Sun and The Wind","115 Spirit Adrift - The Way of Return","116 Scale The Summit - The Winged Bull","117 Mark Deutrom - Through The Ringing Cedars","118 Exivious - Time And Its Changes","119 Metallica - To Live Is To Die","120 Iron Maiden - Transylvania","121 TOOL - Triad","122 Sunn 0))) - Troubled Air","123 Chimp Spanner - Under One Sky","124 Liquid Tension Experiment - Universal Mind","125 Earthless - Violence of the Red Sea","126 Death - Voice of the Soul","127 Fellsilent - Void","128 Tides From Nebula - We Are the Mirror","129 Cloudkicker - We're Goin' in. We're Going Down.","130 Canvas Solaris - When Solar Winds Collide","131 Faith No More - Woodpecker from Mars","132 Rush - YYZ"]
  }
}

// everyone's favorite logistics simulator
onPageReady(function () {
  waitFor(function () { return !!(document.getElementById('burgmenu_mp')); },
    FEATURE_partyInit);
});
