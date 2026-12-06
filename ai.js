const chat = document.getElementById("chat");

let memory = JSON.parse(
    localStorage.getItem("bvp_memory") || "{}"
);

function add(text, type){
    const div = document.createElement("div");
    div.className = "msg " + type;
    div.textContent = text;
    chat.appendChild(div);
    chat.scrollTop = chat.scrollHeight;
}

function answer(message){

    const msg = message.toLowerCase();

    if(msg.includes("hej")){
        return "Hej! Jeg er BVP-AI 😎";
    }

    if(msg.includes("hvem er jeg")){
        return memory.name
            ? "Du er " + memory.name
            : "Det ved jeg ikke endnu.";
    }

    if(msg.startsWith("jeg hedder")){
        const name = message.substring(11).trim();

        memory.name = name;

        localStorage.setItem(
            "bvp_memory",
            JSON.stringify(memory)
        );

        return "Hej " + name + ", jeg husker dig nu!";
    }

    if(msg.includes("hvad er vos")){
        return "VOS er dit operativsystem-projekt.";
    }

    return "Jeg lærer stadig.";
}

function send(){

    const input =
        document.getElementById("input");

    const text = input.value;

    if(!text) return;

    add("Du: " + text,"user");

    add(
        "BVP-AI: " + answer(text),
        "ai"
    );

    input.value="";
}
