const db = supabase.createClient(
    "https://supabase.com/dashboard/project/emxngjldntfnxwebweit",
    "sb_publishable_ZP1AXqhve8gZxIj_QjRjCA_rxv6Y6OZ"
);

const WEBSEARCH_URL =
    "https://emxngjldntfnxwebweit.supabase.co/functions/v1/super-responder";

const chat =
    document.getElementById("chat");

function addMessage(text, type) {

    const div =
        document.createElement("div");

    div.className =
        "message " + type;

    div.textContent =
        text;

    chat.appendChild(div);

    chat.scrollTop =
        chat.scrollHeight;
}

async function searchWeb(question) {

    try {

        const response =
            await fetch(
                WEBSEARCH_URL,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        "apikey":
                            "sb_publishable_ZP1AXqhve8gZxIj_QjRjCA_rxv6Y6OZ",
                        "Authorization":
                            "sb_publishable_ZP1AXqhve8gZxIj_QjRjCA_rxv6Y6OZ"
                    },
                    body: JSON.stringify({
                        query: question
                    })
                }
            );

        const data =
            await response.json();

        console.log(
            "TOASTER WEB:",
            data
        );

        if (
            data.answer
        ) {
            return data.answer;
        }

        if (
            data.results &&
            data.results.length > 0
        ) {

            return (
                data.results[0].content ||
                data.results[0].title
            );
        }

        return null;

    } catch (error) {

        console.error(
            "Websearch fejl:",
            error
        );

        return null;
    }
}

async function getAnswer(question) {

    const q =
        question
            .toLowerCase()
            .trim();

    if (
        /^[0-9+\-*/(). ]+$/
        .test(q)
    ) {

        try {

            const result =
                Function(
                    "return (" +
                    q +
                    ")"
                )();

            return result.toString();

        } catch {}
    }

    const {
        data,
        error
    } = await db
        .from("knowledge")
        .select("*");

    if (error) {

        console.error(error);

        return "🔥 Toasteren brændte databasen.";
    }

    let best = null;
    let bestScore = 0;

    for (const row of data) {

        let score = 0;

        const words =
            row.question
                .toLowerCase()
                .split(" ");

        for (const word of words) {

            if (
                q.includes(word)
            ) {
                score++;
            }
        }

        if (
            score >
            bestScore
        ) {

            bestScore =
                score;

            best = row;
        }
    }

    if (
        best &&
        bestScore > 0
    ) {
        return best.answer;
    }

    const webAnswer =
        await searchWeb(
            question
        );

    if (webAnswer) {

        return webAnswer;
    }

    return "🍞 Det er jeg ikke helt sikker på...";
}

async function send() {

    const input =
        document.getElementById(
            "input"
        );

    const text =
        input.value.trim();

    if (!text) return;

    addMessage(
        text,
        "user"
    );

    input.value = "";

    const answer =
        await getAnswer(
            text
        );

    addMessage(
        answer,
        "ai"
    );
}

addMessage(
    "🍞 Toaster AI online!",
    "ai"
);
