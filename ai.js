const db = supabase.createClient(
    "https://emxngjldntfnxwebweit.supabase.co",
    "sb_publishable_ZP1AXqhve8gZxIj_QjRjCA_rxv6Y6OZ"
);

const chat =
document.getElementById('chat');

function addMessage(text,type){

    const div =
    document.createElement('div');

    div.className =
    'message ' + type;

    div.textContent =
    text;

    chat.appendChild(div);

    chat.scrollTop =
    chat.scrollHeight;
}

async function getAnswer(question){

    const q =
    question.toLowerCase().trim();

    if(/^[0-9+\-*/(). ]+$/.test(q)){

        try{

            return Function(
                "return ("+q+")"
            )().toString();

        }catch{}
    }

    const { data,error } =
    await db
    .from("knowledge")
    .select("*");

    if(error)
        return "🔥 Toasteren brændte databasen.";

    let best = null;
    let bestScore = 0;

    for(const row of data){

        let score = 0;

        const words =
        row.question
        .toLowerCase()
        .split(" ");

        for(const word of words){

            if(q.includes(word))
                score++;
        }

        if(score > bestScore){

            bestScore = score;
            best = row;
        }
    }

if(best)
    return best.answer;

// Internetsøgning

try{

    const response =
    await fetch(
        "https://emxngjldntfnxwebweit.supabase.co/functions/v1/super-responder",
        {
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body:JSON.stringify({
                query: question
            })
        }
    );

    const data =
    await response.json();

    console.log(data);

    if(
        data.results &&
        data.results.length > 0
    ){

        return data.results[0].content ||
               data.results[0].title;
    }

}catch(error){

    console.error(error);

}

return "🍞 Jeg kunne ikke finde noget.";
}

async function send(){

    const input =
    document.getElementById("input");

    const text =
    input.value.trim();

    if(!text) return;

    addMessage(text,"user");

    input.value = "";

    const answer =
    await getAnswer(text);

    addMessage(answer,"ai");
}

addMessage(
"🍞 Toaster AI online!",
"ai"
);
