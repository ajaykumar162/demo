const title = document.getElementById("title");
const Description = document.getElementById("Description");

const submit = document.getElementById("sub");
const clear = document.getElementById("cls");
const Delete = document.getElementById("del");
const update =  document.getElementById("update");


submit.addEventListener("click" , function () {
    let tit = title.value;
    let dec = Description.value;

    if (tit === "" || dec === ""){
        alert("full the details")
    }else{
        alert("submited")
    }
});

clear.addEventListener ("click", function(){
    title.value = "";
    Description.value = "";
});

Delete.addEventListener("click", function() {
    title.value = "";
    Description.value = "";
    alert("Delete")
});

update.addEventListener("click" , function(){
    let ti = title.value;
    let de = Description.value;

    if(ti === "" || de === ""){
        alert("full update item title and Description")
    }else{
        alert("update sucessfull")
    }
});

