const mongoose = require('mongoose');

const connecToDB = async() => {
    try {
        await mongoose.connect("mongodb+srv://chugibhugi5_db_user:qOdtSfqlMiHjNRXx@cluster0.utqljf4.mongodb.net/");
        console.log("Mongo DB coneected succesfully!")
    } catch (error) {
        console.log('Mongodb connection failled', error);
        process.exit(1);

    }
};

module.exports = connecToDB;