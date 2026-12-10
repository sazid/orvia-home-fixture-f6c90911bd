"use strict";
const home = globalThis.orviaHome;
const state = document.querySelector("#state");
document.querySelector("#versions").onclick = () => home.request("showVersions");
document.querySelector("#ask").onclick = () => home.request("showConversation");
document.querySelector("#page").onclick = () => { state.textContent = "Second page"; };
document.querySelector("#save").onclick = () => {
    localStorage.setItem("fixture-value", "orvia-public-fixture");
    state.textContent = "Fixture value saved.";
};
document.querySelector("#read").onclick = () => {
    state.textContent = localStorage.getItem("fixture-value") || "No fixture value.";
};
document.querySelector("#network").onclick = async () => {
    try {
        const response = await fetch("https://raw.githubusercontent.com/sazid/orvia-home-fixture-f6c90911bd/main/probe.txt");
        state.textContent = response.ok ? await response.text() : "Network check failed.";
    } catch {
        state.textContent = "Network check failed.";
    }
};
home.addEventListener("homePressed", () => { state.textContent = "First page"; });
requestAnimationFrame(() => requestAnimationFrame(() => home.request("drawn")));
