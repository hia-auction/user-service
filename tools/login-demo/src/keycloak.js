import Keycloak from "keycloak-js";

const keycloak = new Keycloak({
  url: "http://localhost:8180",
  realm: "hia",
  clientId: "hia-web",
});

export default keycloak;