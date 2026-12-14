function tableCells(line) {
  const s=line.trim().replace(/^\|/,'').replace(/\|$/,'')
  const cells=[];let cell='',tick=false
  for(let i=0;i<s.length;i++){
    const ch=s[i]
    if(ch==='\\'&&s[i+1]==='|'){cell+='|';i++;continue}
    if(ch==='`')tick=!tick
    if(ch==='|'&&!tick){cells.push(cell.trim());cell=''}else cell+=ch
  }
  cells.push(cell.trim());return cells
}

export function parseGuideMarkdown(markdown) {
  const lines=markdown.split(/\r?\n/),blocks=[]
  let i=0
  const heading=/^(#{1,6})\s+(.+)$/
  const bullet=/^\s*(?:[-*+]|\d+\.)\s+(.+)$/
  const fence=/^\s*```(\S*)\s*$/
  const divider=/^\s*(?:-{3,}|\*{3,})\s*$/
  const isTable=(at)=>lines[at]?.trim().startsWith('|')&&lines[at+1]?.trim().startsWith('|')&&tableCells(lines[at+1]).every(c=>/^:?-{3,}:?$/.test(c))
  while(i<lines.length){
    const line=lines[i], fm=line.match(fence), hm=line.match(heading)
    if(!line.trim()||divider.test(line)){i++;continue}
    if(fm){i++;const code=[];while(i<lines.length&&!fence.test(lines[i]))code.push(lines[i++]);if(i<lines.length)i++;blocks.push({kind:'code',language:fm[1]||'text',code:code.join('\n')});continue}
    if(hm){blocks.push({kind:'heading',level:hm[1].length,text:hm[2]});i++;continue}
    if(isTable(i)){const headers=tableCells(line),rows=[];i+=2;while(i<lines.length&&lines[i].trim().startsWith('|')){rows.push(tableCells(lines[i++]));}blocks.push({kind:'table',headers,rows});continue}
    if(bullet.test(line)){const items=[];const ordered=/^\s*\d+\./.test(line);while(i<lines.length&&bullet.test(lines[i]))items.push(lines[i++].match(bullet)[1]);blocks.push({kind:'list',ordered,items});continue}
    const paragraph=[line.trim()];i++
    while(i<lines.length&&lines[i].trim()&&!heading.test(lines[i])&&!fence.test(lines[i])&&!divider.test(lines[i])&&!bullet.test(lines[i])&&!isTable(i))paragraph.push(lines[i++].trim())
    blocks.push({kind:'paragraph',text:paragraph.join(' ')})
  }
  return blocks
}

export function filterReference(items,query,category='All',kind='All') {
  const q=query.trim().toLowerCase().replace(/^\./,'')
  return items.filter(item=>(category==='All'||(item.category||item.group)===category)&&(kind==='All'||item.kind===kind)&&(!q||JSON.stringify(item).toLowerCase().includes(q)))
}

export function tokenizeCode(code,language) {
  if(!['klx','bash','shell','sh','rust','js','javascript','json'].includes(language))return [{text:code,type:''}]
  const pattern=/(#[^\n]*|\/\/[^\n]*|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\b(?:page|app|layout|component|prop|state|let|derived|fn|action|slot|if|else|for|in|import|from|at|route|theme|click|get|post|put|patch|delete|reload|true|false|null|korlix|cargo|npm|build|check|dev|preview|new)\b|\b\d+(?:\.\d+)?\b)/g
  const out=[];let at=0
  for(const m of code.matchAll(pattern)){if(m.index>at)out.push({text:code.slice(at,m.index),type:''});const t=m[0];out.push({text:t,type:t.startsWith('#')||t.startsWith('//')?'comment':t.startsWith('"')||t.startsWith("'")?'string':/^\d/.test(t)?'number':'keyword'});at=m.index+t.length}
  if(at<code.length)out.push({text:code.slice(at),type:''});return out
}
