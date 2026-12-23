"use strict";

const form = document.getElementById("loginForm");
const message = document.getElementById("message");
const loginButton = document.getElementById("loginButton");

form.addEventListener("submit", async function(event) {
  event.preventDefault();

  const email = document
    .getElementById("email")
    .value.trim().toLowerCase();

  const password = document.getElementById("password").value;

  message.textContent = "";

  if (email !== "nuvyra.webdevelopers@tutamail.com") {
    message.textContent = "Unauthorized admin email.";
    return;
  }

  loginButton.disabled = true;
  loginButton.textContent = "Please wait...";

  try {
    const { data, error } =
      await supabaseClient.auth.signInWithPassword({
        email,
        password
      });

    if (error) throw error;

    const { data: admin, error: adminError } =
      await supabaseClient
        .from("nuvyra_admins")
        .select("user_id")
        .eq("user_id", data.user.id)
        .maybeSingle();

    if (adminError || !admin) {
      await supabaseClient.auth.signOut();
      throw new Error("You are not authorized as NUVYRA admin.");
    }

    window.location.href = "./dashboard.html";

  } catch (error) {
    message.textContent =
      error.message || "Login failed.";
  } finally {
    loginButton.disabled = false;
    loginButton.textContent = "LOGIN";
  }
});
