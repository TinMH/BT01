import experss from "express";
import homeController from "../controllers/homeController.js";

let router = experss.Router();

let initWebRoutes = (app) => {
    router.get('/', (req, res) => {
        return res.send('Mai Hồng Tín');
    });

    router.get('/home', homeController.getHomePage);
    router.get('/about', homeController.getAboutPage);
    router.get('/get-crud', homeController.displayGetCRUD);
    router.get('/crud', homeController.getCRUD);
    router.post('/post-crud', homeController.postCRUD);
    router.get('/edit-crud', homeController.getEditCRUD);
    router.post('/put-crud', homeController.putCRUD);
    router.get('/delete-crud', homeController.deleteCRUD);

    return app.use("/", router);
}

export default initWebRoutes;