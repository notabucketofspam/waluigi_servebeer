/*
    COWSPACE
*/
var embedded_cowspace = `
<div id="hoverboots">
<link href="/css/hoverboots.css" type="text/css" rel="stylesheet"/>
  <div id="cowspace">
    <label id="label-for-cowbox" for="cowbox" hidden>
      <input hidden id="cowbox" type="checkbox"/>
      show cowtools?
    </label>
    <button hidden id="quit-x" data-onclick="location.assign(hashgrab())" title="leave the new S.P.A.M.">x</button>
    <button class="" id="cowbtn" title="show cowtools?" popovertarget="cowtools">
      <img alt="cow tools" src="/resource/cow_tools.png" draggable="false"/>
    </button>
  </div>
  <div id="cowtools" class="getitouttahere" popover>
    <div>only the highest-quality meats are selected for serving on waluigi-servebeer.com</div>
    <button id="dinner_button" title="did you bring a big enough plate for dinner, son?">plate</button>
    <button id="wolfjerkeytm_button" title="wolfjerkeytm">wolfjerkey&#8482;</button>
    <button id="meateater" title="plagiarism, grand theft, and fraud">prime cuts</button>
    <button id="teethfeeder" title="You can reset the page, but you can't reset your sins.">reset</button>
  </div>
</div>
`;

function FEATURE_COWSPACE() {
  // inject it directly into userland
  document.body.insertAdjacentHTML("beforeend", embedded_cowspace);

  // start adding the event listeners and whatnot
  var dinner_button = document.getElementById("dinner_button");
  if (dinner_button instanceof HTMLButtonElement) {
    dinner_button.addEventListener("click", how_big);
  }
  var wolfjerkeytm_button = document.getElementById("wolfjerkeytm_button");
  if (wolfjerkeytm_button instanceof HTMLButtonElement) {
		wolfjerkeytm_button.title = wolfjerkeytm;
		wolfjerkeytm_button.addEventListener("click", become_wolfjerkeytm);
  }
  var meateater = document.getElementById("meateater");
  if (meateater instanceof HTMLButtonElement) {
		meateater.addEventListener("click", stupid_meateater);
  }
  var teethfeeder = document.getElementById("teethfeeder");
  if (teethfeeder instanceof HTMLButtonElement) {
		teethfeeder.addEventListener("click", attempt_reset_sins);
  }

  /**@type HTMLInputElement*/
  // var cowbox = document.getElementById('cowbox');
  // if (cowbox instanceof HTMLInputElement) {
  //   cowbox.addEventListener('change', Bev_cowbtn_click);
  //   if (typeof whichStorage!=="undefined" && whichStorage.getItem("show_cowtools") | 0) {
  //     // show_cowtools();
  //     cowbox.checked = true;
  //   }
  // }
  // var cowbtn = document.getElementById('cowbtn');
  // if (cowbtn instanceof HTMLButtonElement) {
		// // cowbtn.addEventListener('click', Bev_cowbtn_click);
  // }

} // this is the end of the function
window['FEATURE_COWSPACE'] = FEATURE_COWSPACE;

function show_cowtools() {
  var cowtools = document.getElementById('cowtools');
  var labelForCowbox = document.getElementById('label-for-cowbox');
  if (cowtools && labelForCowbox) {
    cowtools.classList.toggle('getitouttahere');
    return labelForCowbox.classList.toggle('getitouttahere') | 0;
  } else return 0;
}

function Bev_cowbtn_click() {
  if(whichStorage)
  whichStorage.setItem("show_cowtools", show_cowtools());
}
function how_big() {
  var bwidth = document.body.getBoundingClientRect().width;
  var bheight = document.body.getBoundingClientRect().height;
  var how_wide = innerWidth/devicePixelRatio/96;
  var how_tall = innerHeight/devicePixelRatio/96;
  var snide_comment = (how_wide<3||how_tall<3)?"that's a *small* plate you got there, bud!":
    (how_wide>18||how_tall>18)?"that's a *huge* plate you got there, my dude!":
    "that's an ok size for a plate.";
  alert_II("your dinner plate is "+how_wide.toFixed(2)+'" wide and '+how_tall.toFixed(2)+'" tall. '+snide_comment);
}

var kasa;
async function stupid_meateater(ev) {
  if (typeof kasa === 'undefined') {
    await import('/page/meat-substrate/words.js');
    kasa = window.__WORDS.replace(/\u{2019}/gu,"'").split("|");
  }
  var mimog = document.getElementById('mimog');
  if (!mimog) return;
  var burgmenu = document.getElementById('burgmenu');
  if (!burgmenu) return;
  burgmenu.togglePopover();
  var noodles = document.createNodeIterator(mimog, 4);
  var curry;
  var c = 0;
  while(curry = noodles.nextNode()) {
    if (curry.textContent.trim()&&!curry.textContent.includes("}")) {
      var jerry = curry.textContent.replace(/'/g,"").replace(/\b\w+?\b/g,
      function(emu) {
        var show;
        var ne = 0;
        do {
          show = kasa.at(rui(kasa.length));
        } while (Math.abs(show.length-emu.length)>1 && ne++<99);
        return show;
      });
      curry.textContent = jerry;
    }
    if(c++ > 2011) break; // hehe
  }
  burgmenu.togglePopover();
}

var wolfjerkeytm = "<u>Meat #3: Wolf Jerkey&#8482;</u> I think that Wolf Jerkey&#8482; is pretty good. And I'm not just saying that. What makes Wolf Jerkey&#8482; special is the ingredients. Wolf Jerkey&#8482; is made with 100% Real Wolf Meat&#8482; and 100% Real Honey&#8482;. That's what makes Wolf Jerkey&#8482; special. Preorders available now.";
function become_wolfjerkeytm(ev){
  document.body.style.backgroundColor = "#feefee";
  var mimog = document.getElementById('mimog');
	if (!mimog) return;
  var burgmenu = document.getElementById('burgmenu');
  if (!burgmenu) return;
  burgmenu.togglePopover();
  var noodles = document.createNodeIterator(mimog, 4);
  var curry;
  var c = 0;
  while(curry = noodles.nextNode()) {
    if (curry.textContent.trim()&&!curry.textContent.includes("}")) {
      const dic = document.createElement("span");
      dic.style = "font-family: monospace";
      dic.innerHTML = wolfjerkeytm;
      curry.parentNode.replaceChild(dic, curry);
      curry = noodles.nextNode();
      curry = noodles.nextNode();
    }
    if(c++ > 2020) break; // hehehe
  }
  burgmenu.togglePopover();
  document.getElementById('welcome_steak')?.setAttribute("hidden", "true");
}

/**@param{PointerEvent}ev */
async function attempt_reset_sins(ev) {
  if (typeof window.consume_II === "function") {
    await window.consume_II(window.location.pathname);
    if (typeof window.checkIfBargainBin === 'function') {
			window.checkIfBargainBin();
    }
  }
  document.body.style.backgroundColor = "";
}

FEATURE_COWSPACE();
