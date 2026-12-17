const SHORTCUT_NAME = "JARVIS";
const launch = document.getElementById("launchBtn");
const copy = document.getElementById("copyBtn");
const command = document.getElementById("command");
const feedback = document.getElementById("feedback");

function shortcutUrl(){
  return "shortcuts://run-shortcut?name=" + encodeURIComponent(SHORTCUT_NAME);
}
async function copyCommand(){
  const value = command.value.trim();
  if(!value){ feedback.textContent = "Enter a command first, or choose a Quick Access function."; return false; }
  try{
    await navigator.clipboard.writeText(value);
    feedback.textContent = "Command copied. JARVIS will listen when Voice Mode opens; speak the command aloud.";
    return true;
  }catch(e){
    feedback.textContent = "Clipboard access was unavailable. You can still activate JARVIS and speak your command.";
    return false;
  }
}
launch.addEventListener("click", async ()=>{
  if(command.value.trim()) await copyCommand();
  feedback.textContent = "Launching your JARVIS Shortcut… If iOS asks, allow it to open Shortcuts.";
  window.location.href = shortcutUrl();
});
copy.addEventListener("click", copyCommand);
document.querySelectorAll("[data-command]").forEach(btn=>{
  btn.addEventListener("click", ()=>{
    command.value = btn.dataset.command;
    feedback.textContent = "Command selected. Tap COPY COMMAND, then ACTIVATE JARVIS and speak it when Voice Mode starts.";
    command.focus();
  });
});
if("serviceWorker" in navigator && location.protocol.startsWith("http")){
  window.addEventListener("load", ()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
}