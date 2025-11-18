let sun_value
let btn_sun
let water_value
let btn_water
let break_value
let btn_break
let total_value
let goal_message
let btn_reset
let click_soleil
let click_eau
let click_pause 
let click_total


click_soleil = 0
click_eau = 0
click_pause = 0
click_total = 0



goal_message = document.getElementById('goal_message')



btn_sun = document.getElementById('btn_sun')
btn_sun.addEventListener('click',increment_btn_sun);


btn_water= document.getElementById('btn_water')
btn_water .addEventListener('click',increment_btn_water);

btn_break= document.getElementById('btn_break')
 btn_break.addEventListener('click',increment_btn_break);

btn_reset= document.getElementById('btn_reset')
btn_reset.addEventListener('click',reset);


sun_value = document.getElementById('sun_value')
water_value = document.getElementById('water_value')
break_value = document.getElementById('break_value')
total_value = document.getElementById('total_value')





function increment_btn_sun(){
    click_soleil = click_soleil + 1;
    updateUI();
    
}

function increment_btn_water(){
    click_eau = click_eau + 1;
    updateUI();
     message_eau();

}


function increment_btn_break(){
    click_pause = click_pause+ 1;
    updateUI();
    message();

}

function reset (){

click_soleil = 0
click_eau = 0
click_pause = 0

goal_message.textContent = ""
updateUI();

}

function message(){
if(click_pause > 5) { goal_message.textContent = " Reveilles-toi!"}





}

function message_eau()
{if (click_eau < 3) {goal_message.textContent = "allez ! tu es capables de boire plus d'eau"}
else {goal_message.textContent = ""}
}


   




function updateUI(){
    sun_value.textContent = click_soleil;
    water_value.textContent =  click_eau;
    break_value.textContent = click_pause;
    total_value.textContent = click_soleil + click_eau + click_pause 



}


