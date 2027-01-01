const packs=[
['Starter',49000,59000,100,'Buat merapikan catatan harian.',['Barcode dan input manual','Harga pokok, harga jual, dan untung harian','Stok, kulakan, dan kasbon','Struk WhatsApp, PDF, atau Bluetooth 58 mm','1 saran bisnis dasar']],
['Pro',79000,89000,250,'Buat mencari peluang tambah untung.',['Semua fitur Starter','Semua saran Bedah KonterIN, termasuk kulakan, promo stok lama, dan paket bundling','Segmentasi pelanggan dan antrean WhatsApp manual','Poin loyalitas opsional dan ekspor CSV','Kontrol akses staf']],
 ]
const rp=n=>'Rp'+Math.round(n).toLocaleString('id-ID')
function pricing(i){
 const factor=[1,3,10][i],days=[30,90,365][i],period=['1 bulan','3 bulan','12 bulan'][i]
 const list=packs.map(([name,p,normal,quota,desc,items])=>{
 const total=p*factor,daily=total/days
 const msg='Halo KonterIN! Aku tertarik paket '+name+' untuk '+period+' dengan total promo '+rp(total)+'. '+['','Termasuk bonus 100 scan nota. ','Bayar 10 bulan untuk 12 bulan. '][i]+'Masih tersedia?'
 return {daily,html:'<article class="plan"><h3>'+name+'</h3><p>'+desc+'</p><s>'+rp(normal*factor)+'</s><div><strong>'+rp(total)+'</strong> / '+period+'</div><div class="daily"><b>≈ '+rp(daily)+'/hari</b><br>'+ (name==='Starter'?'Di bawah sekali parkir Rp2.000.':'Di bawah dua gorengan Rp3.000.')+'</div><b>'+quota+' scan AI per bulan</b><ul>'+items.map(t=>'<li>'+t+'</li>').join('')+'</ul><a class="btn" href="https://wa.me/6283835522190?text='+encodeURIComponent(msg)+'">Pilih '+name+'</a></article>'}
 })
 list.push({html:'<article id="tunggu" class="plan"><h3>Multi-Store</h3><p>Untuk pemilik beberapa konter.</p><div class="daily"><b>Daftar tunggu</b><br>Belum dijual. Gratis ikut daftar tunggu.</div><p>Rencananya, kamu bisa membandingkan hasil jualan hingga 5 cabang. Kirim pesan ke admin supaya dikabari saat sudah tersedia.</p><a class="btn" href="https://wa.me/6283835522190?text='+encodeURIComponent('Halo KonterIN, saya ingin masuk daftar tunggu Multi-Store. Mohon kabari saat tersedia.')+'">Ikut daftar tunggu</a></article>'})
 return {list,bonus:['Bayar tiap bulan. Kalau mau coba dulu, mulai dari sini.','Bayar 3 bulan sekaligus, bonus 100 scan nota AI sekali per paket.','Bayar 10 bulan, pakai 12 bulan. Hemat dua bulan dibanding bayar bulanan.'][i],basis:'Total dibayar di awal periode. Hitungan per hari dibulatkan dari total dibagi '+days+' hari. Kuota reguler diberikan tiap bulan.',examples:['Sekali parkir Rp2.000. Starter sekitar '+rp(list[0].daily)+' sehari.','Dua gorengan Rp3.000. Pro sekitar '+rp(list[1].daily)+' sehari.','Salah kasih kembalian Rp20.000 sekali setara sekitar '+Math.round(20000/list[0].daily)+' hari Starter.'].map(t=>'<p>'+t+'</p>').join('')}
}
const choices=[...document.querySelectorAll('.dur button')]
function selectPeriod(i){
 const data=pricing(i)
 choices.forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
 for(let key of ['bonus','basis','examples','plans'])document.getElementById(key).innerHTML=key==='plans'?data.list.map(x=>x.html).join(''):data[key]
}
choices.forEach((b,i)=>b.onclick=()=>selectPeriod(i))
selectPeriod(0)
