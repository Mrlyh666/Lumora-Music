/*!
 * @name 本地曲目
 * @version 1.0
 */
const {on,send,EVENT_NAMES}=window.lx
const rows=Array.from({length:20},(_,i)=>{
  const id='track'+String(i+1).padStart(2,'0')
  return {id,title:'本地曲目 '+id,artist:'Lumora'}
})
on(EVENT_NAMES.request,async ({action,info})=>{
  if(action==='search')return rows.filter(t=>t.title.toLowerCase().includes(info.query.toLowerCase()))
  if(action==='musicUrl' && rows.some(t=>t.id===info.musicInfo.id))return 'local:'+info.musicInfo.id
})
await send(EVENT_NAMES.inited,{status:true,sources:{local:{name:'本地曲目',type:'music',actions:['search','musicUrl']}}})
