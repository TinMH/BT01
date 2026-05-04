import db from '../models/index.js';
import CRUDService from '../service/CRUDService.js';

let getHomePage = async (req, res) => {
    try {
        let data = await db.User.find({});
        console.log('--------------------------');
        console.log(data);
        console.log('--------------------------');
        return res.render('homepage.ejs', {
            data: JSON.stringify(data)
        });
    } catch (error) {
        console.error(error);
        return res.status(500).send('Internal Server Error');
    }
}

let getAboutPage = (req, res) => {
    return res.render('test/about.ejs');
}

let getCRUD = (req, res) => {
    return res.render('crud.ejs');
}

let getFindAllCrud = async (req, res) => {
    let data = await CRUDService.getAllUser();
    return res.render('findAllUser.ejs', {
        dataTable: data,
    });
}

let postCRUD = async (req, res) => {
    try {
        let message = await CRUDService.createNewUser(req.body);
        console.log(message);
        return res.redirect('/get-crud');
    } catch (error) {
        console.error('Error creating user:', error);
        return res.status(500).send('Lỗi: ' + error.message);
    }
}

let getEditCRUD = async (req, res) => {
    let userId = req.query.id;
    if (userId) {
        let userData = await CRUDService.getUserInfoById(userId);
        return res.render('updateUser.ejs', {
            user: userData,
        });
    } else {
        return res.send('Không lấy được id');
    }
}

let putCRUD = async (req, res) => {
    try {
        let data = req.body;
        let allUsers = await CRUDService.updateUserData(data);
        return res.redirect('/get-crud');
    } catch (error) {
        console.error('Error updating user:', error);
        return res.status(500).send('Lỗi: ' + error.message);
    }
}

let deleteCRUD = async (req, res) => {
    try {
        let id = req.query.id;
        if (id) {
            await CRUDService.deleteUserById(id);
            return res.redirect('/get-crud');
        } else {
            return res.send('Không tìm thấy user');
        }
    } catch (error) {
        console.error('Error deleting user:', error);
        return res.status(500).send('Lỗi: ' + error.message);
    }
}

let displayGetCRUD = async (req, res) => {
    try {
        let data = await CRUDService.getAllUser();
        console.log('Data from DB:', data);
        return res.render('findAllUser.ejs', {
            dataTable: data,
        });
    } catch (error) {
        console.error('Error fetching users:', error);
        return res.status(500).send('Lỗi: ' + error.message);
    }
}

export default {
    getHomePage: getHomePage,
    getAboutPage: getAboutPage,
    getCRUD: getCRUD,
    postCRUD: postCRUD,
    getEditCRUD: getEditCRUD,
    putCRUD: putCRUD,
    deleteCRUD: deleteCRUD,
    getFindAllCrud: getFindAllCrud,
    displayGetCRUD: displayGetCRUD
}