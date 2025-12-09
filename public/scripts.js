const socket = io("http://localhost:3000");

socket.on("recieveMessage", (message) => {
  document.getElementById("messages").innerHTML += `<li>${message}</li>`;
});

socket.on("userJoined", (message) => {
  document.getElementById("messages").innerHTML += `<li>${message}</li>`;
});

document.getElementById("messages-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const message = document.getElementById("user-message").value;
  document.getElementById("user-message").value = "";

  socket.emit("sendMessage", message);
});
