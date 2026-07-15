
const xss = require('xss');
const createAppError = require("../utils/appError");
const pool = require("../Config/db");
const mailService = require("../Services/mailService");

const modelContact = {
    addDataToDB: async function (name, phone, email, message) {
        
      const arr = [name, phone, email];
      const conn = await pool.getConnection();
      console.log("TEST");
        try {
    
            await conn.beginTransaction();
            const [contact] = await conn.execute(
              `INSERT INTO contact_parents (name, phone, email) 
                 VALUES (?, ?, ?) 
                 ON DUPLICATE KEY UPDATE 
                    name = VALUES(name), 
                    phone = VALUES(phone), 
                    id = LAST_INSERT_ID(id)`,
              [name, phone, email],
          );
          
          

            const parentsID = contact.insertId;
            
            const [result] = await conn.execute(
              "insert into contact (parent_id, message) value (?, ?)",
              [parentsID, message],
            );
            await conn.commit();

            return parentsID || null;

        } catch (er) {
           await conn.rollback();
        } finally {
            conn.release();
        }
  },
  getContactById: async function (id) {
    const [result] = await pool.query("select * from contact_parents where id = ?", [id]);
    return result || null;
  },
};

const sendEmail = async (body) => {
    const name = xss(body.name) || "";
    const phone = xss(body.phone);
    const email = xss(body.email);
    const message = xss(body.message);
    
    if (!name || !phone || !email || !message) {
        throw createAppError("Field in body not found", 400);
  }
  
  
  const addContact = await modelContact.addDataToDB(name, phone, email, message);
  console.log("TEST");
    
    const result = await modelContact.getContactById(addContact);
    if (!result) {
      throw createAppError("Failed to retrieve user profile data", 500);
    }
    const year = new Date().getFullYear();
    await mailService.sendContactEmail({
      name: result[0].name,
      phone: result[0].phone,
      email: result[0].email,
      message: message,
      year,
    });

    return {
        created_at: new Date()
    }
    
}

module.exports = sendEmail;