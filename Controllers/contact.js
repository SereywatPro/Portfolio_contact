const xss = require("xss");
const contactService = require("../Services/contact")

const contact = async (req, res, next) => {
    try {
        // console.log("TEST");
        const result = await contactService(req?.body)
        
        return res.status(201).json({
          result: true,
          message: "Sended Contact Successfully",
          sendAt: result.created_at,
        });
    } catch (error) {
        console.log(error);
        next(error)
    }
}

module.exports = { contact };