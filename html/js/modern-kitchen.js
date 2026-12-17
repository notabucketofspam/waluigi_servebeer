async function mellonTime() {
  if (typeof EnglishLang === 'undefined') {
    var {EnglishLang, Relatime} = await import('/js/english-lang.js');
    window.EnglishLang = EnglishLang;
    window.Relatime = Relatime;
  }
	let mellons = document.getElementsByClassName('mellon');
	if (mellons.length) {
		let mellon = mellons[0];
    let rightnow = new Date();
    let distime = Relatime.distanceToParts(new Date("2017-01-01T00:00:00Z"), rightnow);
      
    let inside_melon = 'Celebrating '+
    EnglishLang.num(distime.year.value)+
    ' ('+distime.year.value+') '+distime.year.literal+' !!!'+
    '<br>2017&mdash;'+rightnow.getFullYear();

    mellon.innerHTML = inside_melon;
  }
}
setTimeout(mellonTime, 0);
window.mellonTime = mellonTime;

async function chefinate() {
	if (typeof consume_II === 'undefined') {
		const {consume_II, universal_almonds, postconsume_II,
      chef_popstate} = await import('/dist/cuisine.js');
		window.consume_II = consume_II;
    window.universal_almonds = universal_almonds;
    window.postconsume_II = postconsume_II;
    window.chef_popstate = chef_popstate;

    window.addEventListener('popstate', chef_popstate);
    document.addEventListener('click', universal_almonds);

		let mimog  = document.getElementById('mimog');
    if (!mimog) {
      // please don't hurt my dog
      mimog = document.createElement('div');
      mimog.id = 'mimog';
      document.body.appendChild(mimog);

      // insert some important metadata
      document.body.insertAdjacentHTML('beforeend', 
        '<meta id="this_is_outdex"/><meta id="actually_chef"/>');

      // insert the gubbins
			const style_maybe = document.head.querySelector('style');
      if (style_maybe) {
        mimog.appendChild(style_maybe);
      }
      const forbiddenFruits = [
        'burger', 'burgmenu', 'mimog',
        'index_mp','burgmenu_mp',
        'this_is_outdex','actually_chef',
        'welcome_steak', 'return_steak',
        'hoverboots',
      ];
			const chonkers = Array.from(document.body.children);
			for (const chonk of chonkers) {
				if (chonk !== mimog && !forbiddenFruits.includes(chonk.id)) {
					mimog.appendChild(chonk);
				}
			}

      // check if party is already here
      let partyog = document.querySelector('script[src="/js/party-og.js"]');
      if (!partyog) {
        // no party? we gotta fix that.
				const newParty = document.createElement('script');
				newParty.setAttribute('src', '/js/party-og.js');
        document.body.appendChild(newParty);
      } else {
        // party exists
        document.body.insertBefore(partyog, null);
      }

      // find the everything file
			let everythingjs = document.querySelector('script[src="/js/everything.js"]');
      if (everythingjs) {
				// move everything.js to the end of the body
				document.body.insertBefore(everythingjs, null);
      } else {
        // this shouldn't happen
      }
      // same thing for modern-kitchen
      let modernkitchen = document.querySelector('script[src="/js/modern-kitchen.js"]');
      if (modernkitchen) {
        document.body.insertBefore(modernkitchen, null);
      } else {/*unreachable (probably) */ }
      // same thing for cowspace
      let cowspace_script = document.querySelector('script[src="/js/cowspace.js"]');
      if (cowspace_script) {
        document.body.insertBefore(cowspace_script, null);
      } else {
        // no cowspace?
        const theCowspace = document.createElement('script');
        theCowspace.setAttribute('src', '/js/cowspace.js');
				document.body.appendChild(theCowspace);
      }

      // find any spare scripts in the head
			let spareScriptParts = Array.from(document.head.querySelectorAll('script[src]'));
			if (spareScriptParts.length) {
				spareScriptParts.forEach(script => {
					mimog.insertBefore(script, mimog.firstChild);
				});
      } else {
        // no spare scripts in head
      }

      // do the same, but with stylesheets
      let spoonsils = document.head.querySelectorAll('link[rel="stylesheet"]:not([href="/css/great-scott.css"])');
			let spareStylesheets = Array.from(spoonsils);
			if (spareStylesheets.length) {
				spareStylesheets.forEach(link => {
					mimog.insertBefore(link, mimog.firstChild);
				});
      } else {
        // no spare stylesheets in head
      }

      // get rid of any spare comments in the document
      try {
			  let comments = [];
			  let walker = document.createTreeWalker(document.documentElement, NodeFilter.SHOW_COMMENT, null, false);
			  while (walker.nextNode()) {
				  comments.push(walker.currentNode);
        }
			  for (const comment of comments) {
          comment.remove();
        }
      }catch (err){
        // just ignore this
      }

    } else {
      // mimog is real
    }
  } else {
    // consume_II is already defined
  }
}
setTimeout(chefinate, 0);
