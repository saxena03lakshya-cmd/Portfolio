# Small, documented edits to the MIT-licensed Sakuga files so they carry this site's own content.
import re
def edit(f,subs):
    p='public/kits/sakuga/'+f; t=open(p).read()
    for a,b in subs:
        assert t.count(a)==1,(f,a,t.count(a)); t=t.replace(a,b)
    open(p,'w').write('// Adapted for this portfolio from sakuga-vfx by Justin Finkelman (MIT, see LICENSE in this folder).\n'+t)
edit('command.js',[
 ("const DEFAULT_ITEMS = [","const DEFAULT_ITEMS = window.PALETTE_ITEMS || ["),
 (":host { display: inline-block; width: 100%; max-width: 310px; }",":host { display: block; width: 100%; max-width: 460px; }"),
 ("<span>Re-trigger Cut-In</span>","<span>Open</span>"),
 (".pal.closed { display: none; }",".pal.closed { display: none; } .trig { display: none !important; } .row { font-size: 17px !important; padding: 13px 16px !important; }"),
 ("""        if (i !== this.idx) {
          this.select(i, true);
        } else {
          this.execute(i);
        }""","        this.execute(i);"),
 ("    this.open = false;\n    this.pal.classList.add('closed');","    this.open = false;\n    this.pal.classList.add('closed');\n    this.emit('close', {});"),
])
edit('swipe-deck.js',[
 ("const CARDS = [","const CARDS = window.DECK_CARDS || ["),
 (":host { display: inline-block; width: 224px; }",":host { display: inline-block; width: min(440px, 84vw); }"),
 (".deck { position: relative; width: 210px; height: 158px; }",".deck { position: relative; width: min(420px, 80vw); height: 270px; }"),
 (".num { font: 900 22px/1.1",".num { text-align: center; font: 900 33px/1.1"),
 (".note { margin-top: 4px; font: 600 12px/1.2",".note { margin-top: 6px; max-width: 30ch; font: 600 16px/1.35"),
 ("font: 800 11.5px/1.1","font: 800 14px/1.2"),
])
