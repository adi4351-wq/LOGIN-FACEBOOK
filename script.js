// Initialize Facebook SDK
window.fbAsyncInit = function () {
  FB.init({
    appId: "YOUR_APP_ID", // Replace with your Facebook App ID
    cookie: true,
    xfbml: true,
    version: "v18.0",
  });

  FB.AppEvents.logPageView();

  // Check login status on page load
  FB.getLoginStatus(function (response) {
    statusChangeCallback(response);
  });
};

// Load Facebook SDK
(function (d, s, id) {
  var js,
    fjs = d.getElementsByTagName(s)[0];
  if (d.getElementById(id)) {
    return;
  }
  js = d.createElement(s);
  js.id = id;
  js.src = "https://connect.facebook.net/en_US/sdk.js";
  fjs.parentNode.insertBefore(js, fjs);
})(document, "script", "facebook-jssdk");

// Handle login status changes
function statusChangeCallback(response) {
  if (response.status === "connected") {
    // Logged into your app and Facebook
    getUserInfo();
  } else if (response.status === "not_authorized") {
    // The person is logged into Facebook, but not your app
    showLoginButton();
  } else {
    // The person is not logged into Facebook
    showLoginButton();
  }
}

// Get user information
function getUserInfo() {
  FB.api("/me", { fields: "name,email,picture" }, function (response) {
    document.getElementById("status").innerHTML = "Welcome! You are logged in.";
    document.getElementById("user-name").innerHTML = response.name;
    document.getElementById("user-email").innerHTML = response.email;
    document.getElementById("user-picture").src = response.picture.data.url;
    document.getElementById("user-info").style.display = "block";
    document.getElementById("login-section").style.display = "none";
  });
}

// Show login button
function showLoginButton() {
  document.getElementById("status").innerHTML = "Please log in with Facebook.";
  document.getElementById("user-info").style.display = "none";
  document.getElementById("login-section").style.display = "block";
}

// Login with Facebook
document.getElementById("login-btn").addEventListener("click", function () {
  FB.login(
    function (response) {
      if (response.authResponse) {
        statusChangeCallback(response);
      } else {
        console.log("User cancelled login or did not fully authorize.");
      }
    },
    { scope: "email,public_profile" },
  );
});

// Logout
document.getElementById("logout-btn").addEventListener("click", function () {
  FB.logout(function (response) {
    statusChangeCallback(response);
  });
});
