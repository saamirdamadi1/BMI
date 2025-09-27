let height = document.querySelector(".inphe");
let weight = document.querySelector(".inpwe");
let BMITEXT = document.querySelector(".Bmitext");
document.querySelector(".forminp").addEventListener("submit", (e) => {
  e.preventDefault();
    let height2 = parseFloat(height.value);
  let weight2 = parseFloat(weight.value);
  let BMI = weight2 / height2 ** 2;
  if (BMI <= 18.5) {
      BMITEXT.innerText = `شاخص توده های بدنی شما ${BMI.toFixed(2)}.شما در سطح پایین حد مجاز قرار دارد`
    } else if (BMI <= 25) {
       BMITEXT.innerText = `شاخص توده های بدنی شما ${BMI.toFixed(2)} در سطح نرمال قرار دارد`
   } else if (BMI < 30) {
      BMITEXT.innerText = `شاخص توده های بدنی شما ${BMI.toFixed(2)} است. کمی اضافه وزن دارید`
   }else if (BMI <= 35) {
      BMITEXT.innerText = `شاخص توده های بدنی شما ${BMI.toFixed(2)} است. شما در محدوده چاقی است.`
   } else if (BMI >= 35) {
      BMITEXT.innerText = `شاخص توده های بدنی شما ${BMI.toFixed(2)} است.دچار چاقی هستید.`
   }else {
     BMITEXT.innerText = `!لطفا عدد وارد کنید. با‌تشکر`
    }
});
console.dir(BMITEXT);
////////////////////
// let bills = [900, 554, 479, 245, 659, 357, 1000, 587, 968];
// let maliat = function (bills) {
//   return bills >= 350 ? bills * 0.3 : bills * 0.15;
// };
// let tip = [];
// let tep = [];
// for (let i = 0; i <= bills.length; i++) {
  //   let tips = maliat(bills[i]);
//   tip.push(tips);
//   tep.push(tips + bills[i]);
// }

// console.log(tip, tep, bills);
////////////////////
// let height = document.querySelector(".inphe");
// let weghit = document.querySelector(".inpwe");
// let submit = document.querySelector(".forminp");
// console.log(height, weghit, submit);
