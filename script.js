
var KEYS=[ {
    id: "Tab", label:["Tab"], what:"Move to the next link, button or field."
}

,
{
id: "ShiftTab", label:["Shift", "Tab"], what:"Move back to the previous item."
}

,
{
id: "Enter", label:["Enter"], what:"Open a link or press a button."
}

,
{
id: " ", label:["Space"], what:"Press a button or tick a checkbox."
}

,
{
id: "Arrow", label:["↑", "↓", "←", "→"], what:"Move between items in a menu, tabs or radio buttons."
}

,
{
id: "Escape", label:["Esc"], what:"Close a popup, menu or dialog."
}

,
{
id: "Home", label:["Home", "End"], what:"Jump to the start or end of a list or page."
}

];
var list=document.getElementById("keylist");

KEYS.forEach(function(k) {
        var r=document.createElement("div"); r.className="keyrow"; r.setAttribute("role", "listitem");

        r.innerHTML="<div>" +k.label.map(function(l) {
                return '<span class="key">' +l+"</span>"
            }).join(k.id==="ShiftTab" ?"+":"")+"</div><p style='margin:0'>" +k.what+"</p>"; list.appendChild(r)
    });

function find(e) {
    if(e.key==="Tab" &&e.shiftKey)return KEYS[1];
    if(e.key==="Tab")return KEYS[0];
    if(e.key==="Enter")return KEYS[2];
    if(e.key===" ")return KEYS[3];
    if(e.key.indexOf("Arrow")===0)return KEYS[4];
    if(e.key==="Escape")return KEYS[5];
    if(e.key==="Home" ||e.key==="End")return KEYS[6];
    return null
}

document.addEventListener("keydown", function(e) {
        var k=find(e); if( !k&&e.key.length>1&&e.key !=="Shift")return;
        document.getElementById("kcap").textContent=e.key===" " ?"Space":(e.shiftKey&&e.key==="Tab" ?"Shift+Tab":e.key);
        document.getElementById("ktext").textContent=k?k.what:"This key is used for typing text.";
    });
var pr=document.querySelector(".practice");

pr.addEventListener("focusin", function(e) {
        var t=e.target; document.getElementById("focusnow").textContent=t.tagName==="BUTTON" ?t.textContent:t.tagName==="INPUT" ?"checkbox":"link"
    });

pr.querySelectorAll("button").forEach(function(b) {
        b.onclick=function() {
            document.getElementById("pmsg").textContent=b.textContent+" was pressed. Well done!"
        }
    });

pr.querySelector("input").onchange=function(e) {
    document.getElementById("pmsg").textContent=e.target.checked?"Checkbox is ticked.": "Checkbox is empty."
}

;
var C=["Every image has alt text",
"Text colour is easy to read (4.5:1 contrast)",
"Everything works with the Tab key",
"The focus outline is visible",
"Every form field has a label",
"Error messages say how to fix the problem"],
cl=document.getElementById("clist");

C.forEach(function(t) {
        var l=document.createElement("label"); l.className="check"; l.innerHTML='<input type="checkbox"><span>' +t+"</span>"; cl.appendChild(l); l.firstChild.onchange=upd
    });

function upd() {
    var n=cl.querySelectorAll("input:checked").length;
    document.getElementById("cbar").value=n;
    document.getElementById("cmsg").textContent=n+" of "+C.length+" tasks done"
}