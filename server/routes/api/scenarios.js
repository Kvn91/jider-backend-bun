import scenariosController from "../../../src/controllers/scenariosController";

const routes = {
  "/api/scenarios": {
    async GET(req) {
      return scenariosController.getAllScenarios(req);
    },
    async POST(req) {
      return scenariosController.createScenario(req);
    },
    async PUT(req) {
      return scenariosController.updateScenario(req);
    },
  },
  "/api/scenarios/:scenarioId": {
    async GET(req) {
      return scenariosController.getScenario(req);
    },
    async DELETE(req) {
      return scenariosController.deleteScenario(req);
    },
  },
};

// router
//   .route("/characters")
//   .post(scenariosController.addCharacter)
//   .delete(scenariosController.removeCharacter);

export default routes;
