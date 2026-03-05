const password1="1234";
const nome1="utente";
let loginsuccess=false;
function caso()
{
    let num=parseInt(prompt("Inserisci il numero"));
    alert(num);
    
}
function calcola()
{
    let n1=Number(document.getElementById("num1").value);
    let n2=Number(document.getElementById("num2").value);
    let operatore=document.getElementById("num").value;
    if(operatore=="+")
    {
        document.getElementById("display").value=n1+n2;

    }
    if(operatore=="-")
    {
        document.getElementById("display").value=n1-n2;

    }
    if(operatore=="/")
    {
        document.getElementById("display").value=n1/n2;

    }
    if(operatore=="*")
    {
        document.getElementById("display").value=n1*n2;

    }
}
function accedi()
{
    let str1=document.getElementById("nome1").value;
    let str2=document.getElementById("pass1").value;
    if(str1==nome1 && str2==password1)
    {
        alert("Login effettuato con successo");
        let loginsuccess=true;
        document.getElementById("nome1").value="";

    }
    else
    {
        alert("Nome utente o password errati o mancanti");
    }
}
function risposta()
{
    if(document.getElementById("ris2").checked==true)
    {
        alert("risposta giusta");
        document.getElementById("divrosso").style.backgroundColor="red";
    }

}
function consegnatutto()
{
    if(document.getElementById("checkbox1").checked==false)
    {
        alert("Spunta la casella ho controllato tutto");
    }
     if(document.getElementById("checkbox1").checked==true)
    {
        let conferma=confirm("Sei sicuro?")
        if(conferma)
        {
            alert("Compito inviato")
        
        }
        else
        {
            alert("Non invio il compito");
        }
    }
}