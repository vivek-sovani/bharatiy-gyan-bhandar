const ts=require('/home/user/bharatiy-gyan-bhandar/node_modules/typescript'),fs=require('fs'),path=require('path');
const R='/home/user/bharatiy-gyan-bhandar/';const D=/[\u0900-\u097f]/;
exports.lits=function(f,from=1,to=1e9){const src=fs.readFileSync(R+f,'utf8');const sf=ts.createSourceFile(f,src,ts.ScriptTarget.Latest,true,f.endsWith('x')?ts.ScriptKind.TSX:ts.ScriptKind.TS);const o=[];
const v=n=>{const line=sf.getLineAndCharacterOfPosition(n.getStart(sf)).line+1;
 if(ts.isStringLiteral(n)||ts.isNoSubstitutionTemplateLiteral(n)||ts.isTemplateHead(n)||ts.isTemplateMiddle(n)||ts.isTemplateTail(n)||ts.isJsxText(n)){if(D.test(n.text)&&line>=from&&line<=to){let s=n.getStart(sf),e=n.end;if(ts.isJsxText(n)){s=n.pos}o.push({f,line,s,e,kind:ts.SyntaxKind[n.kind],text:n.text})}}
 ts.forEachChild(n,v)};v(sf);return o};
