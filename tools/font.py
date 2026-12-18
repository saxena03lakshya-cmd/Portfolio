# SairaCondensed -> small outline file holding only the letters the 3D title needs.  pip: fonttools
import json
from fontTools.ttLib import TTFont
from fontTools.pens.basePen import BasePen
f=TTFont('node_modules/@fontsource/saira-condensed/files/saira-condensed-latin-800-normal.woff');gs=f.getGlyphSet();cm=f.getBestCmap()
class P(BasePen):
    def __init__(s,g): super().__init__(g); s.o=[]
    def _moveTo(s,p): s.o+=['m',*p]; s.st=p
    def _lineTo(s,p): s.o+=['l',*p]
    def _curveToOne(s,a,b,c): s.o+=['b',*c,*a,*b]
    def _qCurveToOne(s,a,b): s.o+=['q',*b,*a]
    def _closePath(s): s.o+=['l',*s.st]
G={}
for ch in sorted(set('LAKSHYAPORTFOLIOFULLSTACKDEVELOPER?')):
    n=cm[ord(ch)];p=P(gs);gs[n].draw(p);G[ch]=dict(ha=gs[n].width,x_min=0,x_max=0,o=' '.join(str(round(v)) if not isinstance(v,str) else v for v in p.o))
h=f['head'];json.dump(dict(glyphs=G,familyName='SairaCondensed',resolution=h.unitsPerEm,ascender=f['hhea'].ascent,descender=f['hhea'].descent,underlinePosition=0,underlineThickness=0,boundingBox=dict(xMin=h.xMin,yMin=h.yMin,xMax=h.xMax,yMax=h.yMax)),open('src/title-font.json','w'))
