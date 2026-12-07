const db = supabase.createClient(
    "https://emxngjldntfnxwebweit.supabase.co",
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
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        query: question
                    })
                }
            );

        console.log(
            "Web status:",
            response.status
        );

        const data =
            await response.json();

        console.log(
            "Web data:",
            data
        );

        if (
            data.results &&
            data.results.length > 0
        ) {

            return (
                data.results[0].content ||
                data.results[0].title
            );
        }

        if (data.answer) {
            return data.answer;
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

    // Matematik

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

    // Database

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

    if (bestScore > 0) {
        return best.answer;
    }

    // Internetsøgning

    const webAnswer =
        await searchWeb(
            question
        );

    if (webAnswer) {

        return webAnswer;
    }

    return "🍞 Det ved jeg ikke endnu.";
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
