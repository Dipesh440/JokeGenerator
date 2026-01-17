async function generateJoke() {
  const status = document.getElementById("status");
  const jokeDiv = document.getElementById("joke");
  const btn = document.getElementById("jokeBtn");
  const languageSelect = document.getElementById("language");
  const selectedLanguage = languageSelect.value;

  btn.disabled = true;
  status.innerHTML = '<span class="loading">⏳</span> Generating joke...';
  jokeDiv.innerText = "";

  const prompt = `Generate a short, funny joke in '${selectedLanguage}'. Keep it concise, clear, and punchy. Avoid any unnecessary words or explanations.`;

  try {
    const response = await fetch(
      "https://dps-n8n.app.n8n.cloud/webhook/generate-joke",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: prompt })
      }
    );

    if (!response.ok) {
      throw new Error("Server error");
    }

    const data = await response.json();

    if (!data.joke) {
      throw new Error("No joke received");
    }

    status.innerHTML = '<span class="emoji">✅</span>Here\'s your joke:';
    jokeDiv.innerHTML = '<span class="emoji">😂</span>' + data.joke;

  } catch (error) {
    status.innerHTML = '<span class="emoji">❌</span>Oops! Something went wrong';
    jokeDiv.innerText = "Please try again later.";
    console.error(error);
  } finally {
    btn.disabled = false;
  }
}