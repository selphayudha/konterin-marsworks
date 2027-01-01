const inputs=[...document.querySelectorAll('.fields input')]
const money=n=>'Rp'+n.toLocaleString('id-ID')
function calc(nums){
 nums=nums.slice(0,2)
 const n=nums.reduce((a,b)=>a+b,0),base=nums.reduce((a,b,i)=>a+b*[20000,30000][i],0),bonus=Math.floor(n/10)*50000
 return {n,base,bonus,total:base+bonus}
}
function update(){
 const valid=inputs.every(e=>e.validity.valid)
 const {n,base,bonus,total}=calc(inputs.map(e=>Number(e.value)))
 document.querySelector('#subtotal').textContent=valid?n+' konter lunas · Komisi '+money(base)+' + bonus '+money(bonus):'Masukkan angka bulat dari 0 sampai 9.999.'
 document.querySelector('output').textContent=valid?money(total):'—'
}
inputs.forEach(e=>e.oninput=update)
update()
