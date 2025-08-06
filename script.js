let price = 19.5;
let cid = [
  ['PENNY', 0.5],
  ['NICKEL', 0],
  ['DIME', 0],
  ['QUARTER', 0],
  ['ONE', 0],
  ['FIVE', 0],
  ['TEN', 0],
  ['TWENTY', 0],
  ['ONE HUNDRED', 0]
];
const purchaseBtn=document.getElementById("purchase-btn")
const displayChange=document.getElementById("change-due")
const userInput=document.getElementById("cash")
const priceDisplay=document.getElementById("price")
const registerDrawer=document.getElementById("register")


const formatResult=(change,status)=>{
  displayChange.innerHTML=`<p>Status: ${status}</p>`
  displayChange.innerHTML+=change.map(([domi,c])=>
  `<p>${domi}: $${c}</p>
  `).join('')
}


const checkcash=()=>{
  const cashinput=Math.round(Number(userInput.value)*100)
  const price1=Number(price)*100
  if(cashinput===price1){
    displayChange.innerHTML=`<p>No change due - customer paid with exact cash</p>`
    userInput.value=''
    return

  }
  if(cashinput<price1){
    alert("Customer does not have enough money to purchase the item")
    userInput.value=''
    return

  }
  let change=cashinput-price1
  const cidReverse=[...cid].reverse().map(([ci1,ci2])=>[
    ci1,Math.round(ci2*100)
  ])
  const domincent= [10000, 2000, 1000, 500, 100, 25, 10, 5, 1]
  const result={status:'OPEN',changeResult:[]}
  const totalCash=cidReverse.reduce((prec,[_,p1])=>prec+p1,0)
  if(totalCash<change){
    displayChange.innerHTML=`<p>Status: INSUFFICIENT_FUNDS</p>`
    return
  }
  if(totalCash===change){
    result.status="CLOSED"
  }
  for(let i=0;i<cidReverse.length;i++){
    if(domincent[i]<=change && change>0){
      const [domi,total]=cidReverse[i]
      const possiblechange=Math.min(total,change)
      const count=Math.floor(possiblechange/domincent[i])
      const amountchange=count*domincent[i]
      change-= amountchange
       if(count>0){
      result.changeResult.push([domi,amountchange/100])
    }
     

    }

   
  }
  if(change>0){
    displayChange.innerHTML=`<p>Status: INSUFFICIENT_FUNDS</p>`
    return

  }
  formatResult(result.changeResult,result.status)
  updateUI(result.changeResult)



  

}

const updateUI=(change)=>{
  const currencyMap={
    PENNY:'Pennies',
    NICKEL:"Nickels",
    DIME:"Dimes",
    QUARTER:"Quaters",
    ONE:"Ones",
    FIVE:"Fives",
    TEN:"Tens",
    TWENTY:"Twenties",
    'ONE HUNDRED':"Hundreds"
  }

  if(change){
    change.forEach(([a,b])=>{
      const target=cid.find(([c])=>c===a)
      target[1]=(Math.round(target[1]*100)-Math.round(b*100))/100
    })
  }
  userInput.value=""
priceDisplay.textContent=`Total : $${price}`
registerDrawer.innerHTML=`<p>Cash Drawer:</p>
   ${
     cid.map(([ci1,c2])=> `<p>${currencyMap[ci1]}:$${c2}</p>`).join('')
   }

`



}
purchaseBtn.addEventListener("click",checkcash)

updateUI()
