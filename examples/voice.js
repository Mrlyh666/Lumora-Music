/*!
 * @name 我的录音
 * @version 1.0
 */
const {on,send,EVENT_NAMES}=window.lx
const rows=Array.from({length:1},(_,i)=>{
  const id='voice'+String(i+1).padStart(2,'0')
  return {id,title:'我的录音 '+id,artist:'Lumora'}
})
on(EVENT_NAMES.request,async ({action,info})=>{
  if(action==='search')return rows.filter(t=>t.title.toLowerCase().includes(info.query.toLowerCase()))
  if(action==='musicUrl' && rows.some(t=>t.id===info.musicInfo.id))return 'local:'+info.musicInfo.id
})
await send(EVENT_NAMES.inited,{status:true,sources:{local:{name:'我的录音',type:'music',actions:['search','musicUrl']}}})
