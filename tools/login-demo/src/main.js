import keycloak from "./keycloak.js";

const authenticated = await keycloak.init({ pkceMethod: "S256" });
console.log("Access Token 있음:", Boolean(keycloak.token));
console.log("Access Token 대상:", keycloak.tokenParsed?.aud);

const app = document.querySelector("#app");
app.textContent = authenticated ? "로그인 상태" : "비로그인 상태";

const loginButton = document.querySelector("#login-button");
loginButton.hidden = authenticated;

loginButton.addEventListener("click", () => {
  keycloak.login();
});

const userInfo = document.querySelector("#user-info");
if (authenticated) {
  try {
    const response = await fetch("/api/users/me", {
      headers: {
        Authorization: `Bearer ${keycloak.token}`,
      },
    });

    console.log("내 정보 조회 상태:", response.status);

    if (response.ok) {
      const { data } = await response.json();

      userInfo.textContent = [
        `회원 ID: ${data.id}`,
        `이메일: ${data.email}`,
        `닉네임: ${data.nickname}`,
      ].join("\n");
    } else {
      userInfo.textContent = `내 정보 조회에 실패했습니다. (${response.status})`;
    }
  } catch {
    userInfo.textContent = "내 정보를 불러오지 못했습니다. 연결을 확인한 뒤 페이지를 새로고침해 주세요.";
  }
}
