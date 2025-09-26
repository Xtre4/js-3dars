// let matem = Math.round(12.1) butunlab beradi 5 dan > va == bosa tepaga qarab butunlaydu 4 va undan past son bolsa pastga qarab butunlaydi
// console.log(matem);

// let matem = Math.floor(25.9) faqat pastga yaxlitlab beradu
// console.log(matem);
// let matem = Math.ceil(24.1) faqat tepaga yaxlitlab beradi
// console.log(matem);

// let matem = Math.sqrt(10000) nmadir
// console.log(matem);
// let matem = Math.max(100, 200, 300, 1200) eng katta sonni olib beradi
// let matem = Math.min(100, 200, 300, 1200)
// console.log(matem);
// let matem = Math.trunc(23.100) floor bilan bir xil
// console.log(matem);
// let matem = Math.round(Math.random() * 7)
// console.log(matem);


// alert('Disko Samarqandga xush kelibsiz ')
// let ism = prompt('ismini yoz')
// let yosh = +prompt('yoshingzni yoz')

// if (ism === 'emir' && yosh > 18) {
//     alert('diskotekaga xush kepsan')
// } else {
//     alert('surbottan')

// }
alert(`Sizda hozir random sonlar chiqishni boshledi`)
let random = Math.round(Math.random() * 3)
alert(`random orqali chiqqan son: ${random}`)
confirm(`biz random sonni 2 ga kopaytrmoqchimiz va bolmoqchimiz !`);
confirm(`random orqali chiqqan son: ${random} edi
    biz uni 2 ga kopaytridik: ${random * 2} 
    va shu sonni 2 ga bolib: ${random / 2} 
    va shu sonni 3 ga bolgan dagi qoldiq: ${random / 3} chiqardik `)
